package com.agritrack.test;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
import org.openqa.selenium.By;
import org.openqa.selenium.WebElement;

public class SignupTest extends BaseTest {

    @Test
    public void testSignupFlow() {
        driver.get(baseUrl + "/signup");
        
        // Fill signup form
        driver.findElement(By.name("name")).sendKeys("Test Farmer");
        driver.findElement(By.name("email")).sendKeys("newfarmer@example.com");
        driver.findElement(By.name("password")).sendKeys("securePass123");
        driver.findElement(By.name("confirmPassword")).sendKeys("securePass123");
        
        // Submit
        driver.findElement(By.cssSelector("button[type='submit']")).click();
        
        // Wait for redirect
        try { Thread.sleep(2000); } catch (InterruptedException e) {}
        
        assertTrue(driver.getCurrentUrl().contains("dashboard"), "Should redirect to dashboard after signup");
    }
}