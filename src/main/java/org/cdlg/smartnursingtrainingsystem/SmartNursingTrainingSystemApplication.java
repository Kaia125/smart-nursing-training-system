package org.cdlg.smartnursingtrainingsystem;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
@MapperScan("org.cdlg.smartnursingtrainingsystem.mapper")
public class SmartNursingTrainingSystemApplication {

    public static void main(String[] args) {
        SpringApplication.run(SmartNursingTrainingSystemApplication.class, args);
    }

}
