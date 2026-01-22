VideChat app architect


1.Login page with create a new button in botton

*It will take the data where that my main post method data is matched with gmail and password.


2.Go to create a new account.
*There will be field of name,surname and date of birth where there we are using post method  and saved to databased so when user login the data will shown in profile. and in Info section. in this section we have using draft and resume
and back end verifies and generate jwt so my user ID include on that and sending for frontend via https cookies so it cannot access by JavaScript.

3.Go to mobile numbers section where there is we are using 1 input felt that is number enter your mobile number that field user will fill the form and that data will go to my backend as same API backend using put method by using userId so it will match with the same user. 



4.Go to create a gmail and password section

*where there is a user create a real Gmail and the password must be a length at least 8 length here we are using the same API by using put method and by using user ID so it will match with the same user.


5. Go to upload the proile picture 
this section also we are doing the same by using the same API and put method. but for image we cannot send the file with Jason stringify so we will send as a form data.


after this my profile will be verified successfully. and I will redirect to login page at a main page and also I am using a react redux toolkit for when user login after also the reload the page it will not so login page  it will redirect login auth page.
        
        
        Dashboard Auth page.
* There should be header and in next line there should like a navbar home page and add friends page and notification page and logout page.
and after next line there should be my like user profile and there is input field with playholder like what are you thinking today? inside that what are you thinking today are you open page using router and that user data will send to back end using post method so when user come to homepage they will see the same thinking message by using get method with naming same user post the message.

