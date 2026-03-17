package rc.ac.singidunum.programski_jezici.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import rc.ac.singidunum.programski_jezici.entity.Hall;

@Repository
public interface HallRepository extends JpaRepository<Hall, Integer> {
}
