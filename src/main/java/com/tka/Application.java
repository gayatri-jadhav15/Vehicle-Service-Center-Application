package com.tka;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.boot.web.servlet.support.SpringBootServletInitializer;

@SpringBootApplication 
public class Application extends SpringBootServletInitializer { //Normally, Spring Boot starts using its own embedded server.
                                                         //But you are deploying your project on an external Tomcat server.
                                                         //SpringBootServletInitializer helps external Tomcat initialize your Spring Boot application.

    public static void main(String[] args) {
        SpringApplication.run(Application.class, args);
        System.out.println("Application Started Successfully!");
    }

    @Override
    protected SpringApplicationBuilder configure(
            SpringApplicationBuilder application) {

        return application.sources(Application.class);
    }
}