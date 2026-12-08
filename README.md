# Cinemax - Cinema Ticket Shop

Cinemax is a cinema ticket shop: an **Angular 18** frontend and a **Spring Boot** REST backend backed by **MariaDB**.
It is self-hosted in a homelab and served at **[cinema.lilixkube.net](https://cinema.lilixkube.net)**. The infrastructure around it covers load balancing, database replication, a firewall with VPN-only administration, monitoring, a SIEM and vulnerability scanning.

![Cinemax infrastructure](docs/architecture.svg)

## Tech Stack

**Frontend**
- Angular 18.2 (standalone components, no NgModules)
- Angular Material 18 (UI components throughout)
- SweetAlert2 (confirmation dialogs on signup)
- TypeScript 5.5
- Karma / Jasmine (unit testing)

**Backend**
- Spring Boot 3.4, Java 21, Maven
- Spring Data JPA, Spring Security (BCrypt, HTTP Basic for admin)
- MariaDB (primary + replica)

**Infrastructure**
- Proxmox VE (VMs + LXC containers)
- Cloudflare (DNS, TLS, DDoS protection)
- OPNsense (firewall, NAT, OpenVPN)
- HAProxy (load balancer), nginx (web servers)
- Prometheus + Grafana (metrics), ELK / Elastic Security (SIEM), OpenVAS (vulnerability scanning)
- TrueNAS (storage, WireGuard site-to-site)
- Terraform + AWS SES (alert e-mail, in progress)

---

## Application

### Frontend
- Movie browsing (Now Showing, Coming Soon, movie details, trailers), search with filters, gift cards, login / signup and user profile.
- Admin page for managing halls, projections, customers and tickets.
- Talks to the backend via a relative `/api` base path (`src/app/services/api.service.ts`). In production, HAProxy routes `/api` to the backend, so no CORS or hardcoded hosts are needed.

### Backend REST API
Spring Boot application in `backend/programski-jezici`.

| Resource | Endpoint | Public | Admin only |
|---|---|---|---|
| Halls | `/api/hall` | `GET` | create / update / delete |
| Projections | `/api/projection` | `GET` | create / update / delete |
| Customers | `/api/customer` | `POST` (create) | list / read / update / delete |
| Users | `/api/user` | `POST` (register) | list / read / update / delete |
| Tickets | `/api/ticket` | — | all operations |

- Stateless API (no sessions, CSRF disabled), passwords hashed with **BCrypt**.
- Admin credentials come from environment variables (`APP_ADMIN_USERNAME` / `APP_ADMIN_PASSWORD`), not from the code.

### Deployment files (`deploy/`)
| File | Purpose |
|---|---|
| `nginx/cinema-max.conf` | nginx site: serves the Angular build from `/var/www/cinema-max`, SPA fallback to `index.html` |
| `backend/cinema-max-backend.service` | systemd unit: runs the Spring Boot jar as an unprivileged `cinemamax` user |
| `backend/backend.env.example` | template for `/etc/cinema-max/backend.env` (DB URL and credentials, `chmod 600`) |
| `terraform/AWS/` | Terraform for AWS SES alert e-mail (in progress) |

---

## Infrastructure

Everything runs on a single **Proxmox VE** server. The only public entry points are **HAProxy** (web traffic, through Cloudflare) and **OPNsense** (OpenVPN for administration).

### Request flow
1. The user opens `https://cinema.lilixkube.net`. **Cloudflare** terminates TLS and filters DDoS traffic.
2. Cloudflare forwards the request to **HAProxy**. HAProxy accepts HTTP **only from Cloudflare IP ranges**, so the origin cannot be reached directly.
3. HAProxy load-balances static traffic across **three nginx servers** and routes `/api` to the **Spring Boot backend**.
4. The backend reads and writes **DB-1 (MariaDB)**, which replicates to **DB-2**.

### Hosts
| Host | Address | Type | Role |
|---|---|---|---|
| OPNsense | 10.10.100.1 | VM | firewall, NAT, OpenVPN |
| Monitoring | 10.10.100.20 | VM | Prometheus + Grafana |
| ELK | 10.10.100.24 | VM (K3s) | Elastic Security (SIEM) |
| OpenVAS | 10.10.100.39 | VM | vulnerability scanner |
| HAProxy | 10.10.100.49 | VM | load balancer, public web entry |
| www-1 / www-2 / www-3 | 10.10.100.90–92 | LXC | nginx, Angular build |
| Backend | 10.10.100.93 | LXC | Spring Boot API |
| DB-1 | 10.10.100.94 | LXC | MariaDB primary |
| DB-2 | 10.10.100.95 | LXC | MariaDB replica |
| TrueNAS | 192.168.100.2 | separate server | storage over WireGuard site-to-site |

### Network and security
- **Private LAN** `10.10.100.0/24`: application servers have no public addresses.
- **Cloudflare in front**: TLS, DDoS protection, and the origin only accepts Cloudflare IPs.
- **VPN-only administration**: SSH, Grafana, Kibana and OpenVAS are reachable only through OpenVPN on OPNsense.
- **Least privilege on the backend**: dedicated system user, secrets in a root-owned env file, admin endpoints behind authentication.
- **Vulnerability management**: OpenVAS scans the hosts.
- **Site-to-site VPN**: WireGuard tunnel between the Proxmox network and the TrueNAS server.

### Availability
- **Three nginx web servers** behind HAProxy: one can go down without taking the site offline.
- **MariaDB replication** DB-1 → DB-2.

### Monitoring and SIEM
- **Prometheus** scrapes **13 targets** every 10 s: node_exporter on every host, the OPNsense exporter plugin and HAProxy metrics. Data is kept for 90 days.
- **Grafana** dashboards on top of Prometheus.
- **ELK / Elastic Security** collects logs and runs detection rules.
- The collected metrics were also used for an ML project that classifies server CPU overload (normal / light / heavy / critical) from Prometheus data.

### Alert e-mail with AWS SES (in progress)
Goal: important alerts reach the administrator's inbox without running a public mail server in the homelab.

```
Prometheus rules ─► Alertmanager ─┐
                                  ├─ SMTP 587 (TLS) ─► AWS SES ─► administrator inbox
ELK detections ───────────────────┘                      └─► SNS ─► bounce / complaint notifications
```

- Senders: `prometheus-notification@lilixkube.net` (infrastructure) and `elk-security@lilixkube.net` (security).
- Provisioned with **Terraform** in `deploy/terraform/AWS/`: SES domain identity with DKIM, Cloudflare DNS records (SPF, DKIM, DMARC), a least-privilege IAM SMTP user, and an SNS topic for delivery events.
- Outbound only: OPNsense allows TCP 587 from the monitoring and ELK hosts and blocks other outbound SMTP. No inbound ports are opened.

## Roadmap
- [ ] AWS SES alerting (Terraform, Alertmanager, ELK)
- [ ] Network segmentation with VLANs on OPNsense (DMZ / app / DB / management)
- [ ] Backups to TrueNAS (Proxmox VM backups, MariaDB dumps, Prometheus/ELK snapshots) and restore tests
- [ ] Storage monitoring and alerts (ZFS, SMART)
- [ ] Kubernetes (K3s) deployment with blue-green rollouts
