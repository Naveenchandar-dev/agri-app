package com.agritrack.test;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
import org.openqa.selenium.By;
import org.openqa.selenium.WebElement;

public class LoginTest extends BaseTest {

    @Test
    public void testSuccessfulLogin() {
        driver.get(baseUrl + "/login");
        
        // Find elements (using the mock IDs or standard attributes)
        WebElement emailInput = driver.findElement(By.name("email"));
        WebElement passwordInput = driver.findElement(By.name("password"));
        WebElement submitButton = driver.findElement(By.cssSelector("button[type='submit']"));
        
        // Perform actions
        emailInput.sendKeys("farmer@example.com");
        passwordInput.sendKeys("password123");
        submitButton.click();
        
        // Assert redirection to dashboard
        // Note: In a real app, you'd wait for URL change or an element on the dashboard
        try { Thread.sleep(2000); } catch (InterruptedException e) {}
        
        String currentUrl = driver.getCurrentUrl();
        assertTrue(currentUrl.contains("dashboard"), "Should redirect to dashboard after login");
    }
    
    @Test
    public void testInvalidLogin() {
        driver.get(baseUrl + "/login");
        
        driver.findElement(By.name("email")).sendKeys("wrong@example.com");
        driver.findElement(By.name("password")).sendKeys("wrong");
        driver.findElement(By.cssSelector("button[type='submit']")).click();
        
        // In this prototype, we might check for an error message or that URL hasn't changed
        // This is a placeholder assertion
        assertTrue(driver.getCurrentUrl().contains("login"), "Should stay on login page");
    }
}