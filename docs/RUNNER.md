# Podizanje GitHub Actions runnera (prod-tower)

Izdvojeno iz plana migracije na K3s (tačka 7.1) i usklađeno sa trenutnim stanjem: namespace-ovi `cinema-dev` i `cinema-prod`, image-i na AWS ECR-u.

Ovaj dokument pokriva **samo runner**. Build i deploy workflow se pišu posle.

## 1. Čemu služi

GitHub ne može da dođe do klastera, jer je API (`10.10.100.110:6443`) u privatnoj mreži. Runner na prod-tower-u zato sam zove GitHub, preuzima posao i izvršava `kubectl` iznutra.

```
git push main → GitHub Actions
   ├─ build   (ubuntu-latest, kod GitHub-a):  docker build + push na ECR
   └─ deploy  (self-hosted, prod-tower):      kubectl → k3smaster:6443
```

Pošto se build radi kod GitHub-a, na prod-tower-u **ne treba** Docker.

## 2. Preduslovi

- Ubuntu/Debian x64 mašina `prod-tower`; za ovu namenu je dovoljno oko 1 vCPU i 1 GB RAM
- izlaz ka internetu na TCP 443; **nijedan ulazni port** se ne otvara
- pristup masteru na TCP 6443

Provera sa prod-tower-a:

```bash
curl -sI https://github.com | head -1
nc -zv 10.10.100.110 6443
```

## 3. Prvo zaštiti repo

Repo je **javan**. Bilo ko može da pošalje pull request u kome je izmenio workflow tako da se izvršava na `self-hosted`, dakle unutar tvoje mreže. Uslov „deploy samo na push u main“ to ne sprečava, jer napadač menja baš taj fajl.

Pre registracije runnera, na GitHub-u:

1. **Settings → Actions → General**, odobravanje workflow-a iz fork-ova: **Require approval for all external contributors**
2. Na istoj strani, **Workflow permissions**: **Read repository contents**
3. **Settings → Environments → New environment** `production`: uključi **Required reviewers** (ti) i dozvoli samo granu `main`

Pre svakog odobravanja tuđeg PR-a pogledaj da li menja `.github/workflows/`. Najsigurnija varijanta je da repo bude privatan.

## 4. Instalacija runnera

Sve na prod-tower-u. Runner radi kao poseban korisnik, bez sudo prava.

```bash
sudo useradd -r -m -s /bin/bash github-runner
sudo mkdir -p /opt/actions-runner
sudo chown github-runner: /opt/actions-runner
cd /opt/actions-runner
```

Preuzimanje i provera checksum-a (v2.339.1, najnovija na dan 23.12.2026; runner se posle sam ažurira):

```bash
F=actions-runner-linux-x64-2.339.1.tar.gz
sudo -u github-runner curl -fLO https://github.com/actions/runner/releases/download/v2.339.1/$F
echo "54f810059f43463d2caf9d57fec2fc04fab8f57fd207c6d77be57ff7f07ba11f  $F" | sha256sum -c
```

Nastavi samo ako piše `OK`:

```bash
sudo -u github-runner tar xzf $F
sudo ./bin/installdependencies.sh
```

## 5. Registracija

Token uzmi sa **Settings → Actions → Runners → New self-hosted runner**. Važi 1 sat. Ne stavljaj ga u komandu, skripta će ga sama zatražiti:

```bash
sudo -u github-runner -H ./config.sh \
  --url https://github.com/skuller7/cinema-max \
  --name prod-tower \
  --labels prod-tower
```

Na ostala pitanja pritisni Enter. Zatim ga pokreni kao servis:

```bash
sudo ./svc.sh install github-runner
sudo ./svc.sh start
sudo ./svc.sh status
```

Na GitHub-u runner treba da bude **Idle**.

## 6. kubectl

Ista verzija kao klaster:

```bash
cd /tmp
curl -fLO https://dl.k8s.io/release/v1.37.4/bin/linux/amd64/kubectl
echo "$(curl -fsL https://dl.k8s.io/release/v1.37.4/bin/linux/amd64/kubectl.sha256)  kubectl" | sha256sum -c
sudo install -m 755 kubectl /usr/local/bin/kubectl
```

## 7. Pristup klasteru

Admin kubeconfig **ne ide** na prod-tower. Runner dobija nalog `deployer`, koji sme samo da menja deployment-e u jednom namespace-u.

### 7.1 Na masteru: nalog i prava

`deployer.yaml`:

```yaml
apiVersion: v1
kind: ServiceAccount
metadata:
  name: deployer
---
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  name: deployer
rules:
  - apiGroups: ["apps"]
    resources: ["deployments"]
    verbs: ["get", "list", "watch", "patch"]
  - apiGroups: ["apps"]
    resources: ["replicasets"]
    verbs: ["get", "list", "watch"]
  - apiGroups: [""]
    resources: ["pods"]
    verbs: ["get", "list", "watch"]
---
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: deployer
subjects:
  - kind: ServiceAccount
    name: deployer
    namespace: cinema-dev   # za prod: cinema-prod
roleRef:
  kind: Role
  name: deployer
  apiGroup: rbac.authorization.k8s.io
```

```bash
kubectl -n cinema-dev apply -f deployer.yaml
```

Izvezi CA sertifikat klastera (nije tajna) i prebaci ga na prod-tower kao `/tmp/k3s-ca.crt`:

```bash
kubectl config view --raw --minify \
  -o jsonpath='{.clusters[0].cluster.certificate-authority-data}' | base64 -d > k3s-ca.crt
```

Napravi token (720h = 30 dana):

```bash
kubectl -n cinema-dev create token deployer --duration=720h
```

Token je tajna: ne ide u Git, chat ni logove.

### 7.2 Na prod-tower-u: kubeconfig

Prebaci se na korisnika runnera:

```bash
sudo -u github-runner -H bash
```

Pa u tom shell-u, uz lepljenje tokena kad `read` stane:

```bash
umask 077
mkdir -p ~/.kube
export KUBECONFIG=~/.kube/cinema-dev
read -rs TOKEN
```

```bash
kubectl config set-cluster k3s --server=https://10.10.100.110:6443 \
  --certificate-authority=/tmp/k3s-ca.crt --embed-certs=true
kubectl config set-credentials deployer --token="$TOKEN"
kubectl config set-context cinema-dev --cluster=k3s --user=deployer --namespace=cinema-dev
kubectl config use-context cinema-dev
unset TOKEN
```

### 7.3 Provera prava

```bash
kubectl auth can-i patch deployments      # yes
kubectl auth can-i get secrets            # no
kubectl auth can-i get pods -n kube-system # no
exit
```

## 8. Test preko GitHub-a

`.github/workflows/runner-test.yml`:

```yaml
name: runner-test
on: workflow_dispatch
permissions: {}
jobs:
  test:
    runs-on: [self-hosted, prod-tower]
    steps:
      - run: |
          whoami
          kubectl --kubeconfig "$HOME/.kube/cinema-dev" auth can-i patch deployments
```

Fajl mora biti na grani `main` da bi se dugme pojavilo. Pokreni ga: **Actions → runner-test → Run workflow**. Očekivano: `github-runner` i `yes`. Logovi javnog repoa su javni, pa u njima ne ispisuj ništa osetljivo.

## 9. Kasnije za produkciju

Kad dev proradi, ponovi korak 7 sa `cinema-prod` (i u `subjects`) i fajlom `~/.kube/cinema-prod`. Prod deploy job mora da ima `environment: production`, da bi čekao tvoje odobrenje.

To odobrenje ne štiti sam fajl: svaki job koji se izvrši na runneru može da ga pročita. Zato je korak 3 obavezan.

## 10. Održavanje

| Šta | Kako |
|---|---|
| Logovi | `sudo journalctl -u 'actions.runner.*' -f` |
| Restart | `cd /opt/actions-runner && sudo ./svc.sh stop && sudo ./svc.sh start` |
| Token ističe (30 dana) | novi `create token`, pa `set-credentials` iz 7.2 |
| Sumnja na kompromitovan token | `kubectl -n cinema-dev delete sa deployer`, pa ponovi korak 7 |
| Uklanjanje runnera | `sudo ./svc.sh stop && sudo ./svc.sh uninstall`, pa **Remove** na GitHub-u |

## Kontrolna lista

- [ ] Odobravanje workflow-a iz fork-ova uključeno
- [ ] Environment `production` ima reviewera i samo granu `main`
- [ ] Runner je Idle i radi kao `github-runner`, ne kao root
- [ ] `can-i patch deployments` = yes, `can-i get secrets` = no
- [ ] `runner-test` prolazi
- [ ] Podsetnik za obnovu tokena na 30 dana
