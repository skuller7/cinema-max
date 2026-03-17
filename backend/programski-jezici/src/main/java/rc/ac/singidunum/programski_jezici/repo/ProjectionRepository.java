package rc.ac.singidunum.programski_jezici.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import rc.ac.singidunum.programski_jezici.entity.Projection;

@Repository
public interface ProjectionRepository extends JpaRepository<Projection, Integer> {
}
