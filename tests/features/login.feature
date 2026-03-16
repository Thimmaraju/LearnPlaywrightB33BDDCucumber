Feature: Verify Login functionality

 

Scenario: Verify login with valid Credentials 

 Given User Launch Application 
 When  User enter username "Admin" and password "admin123"
 And User clicks on login Button 
 Then User should be navigated to dashboard Page 

Scenario: Verify login with Invalid username and valid password  

 Given User Launch Application 
 When  User enter username "gbfvhd" and password "admin123"
 And User clicks on login Button 
 Then User should get login error Message

@smoke
Scenario: Verify login with valid username and invalid password  

 Given User Launch Application 
 When  User enter username "Admin" and password "egberhjb"
 And User clicks on login Button 
 Then User should get login error Message

Scenario: Verify login with invalid username and invalid password  

 Given User Launch Application 
 When  User enter username "Adhyughyurmin" and password "egbjerheberhjb"
 And User clicks on login Button 
 Then User should get login error Message