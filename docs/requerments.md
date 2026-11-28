NGL APP [anonymous-messaging-app]
* send message
* send anonymous-message, get profile -view , 
* handle massage,


- tech stack: 
    - express
    - javascript
    - mongodb - mongoose
    - redis [caching]
    - node mailer
    - jwt
    - bcrypt  hashing
    - Oath2 [google]
    - validation [zod - joi]
    - error handling [appError]
    - rate limiting **
    - load balancer

- OTP: 
    -delete OTP after 10 min.
    - delete OTP after usage.
    - store OTP temporarily
        - store in database mongodb support ttl
        - redis support ttl (best practice using caching)
- TODO : link
    - verify email


- features
    - authentication flow:
        - register
        - verify email using otp
        - login
        - reset password
        - send otp 
        - login with google
        - log out.
    - message flow:
        - send a message 
        - view message
        - delete message
    - user flow:
        - view profile
        - edit profile
        - delete profile
    - guards
        - authentication token

-------------
- seasion 1
  - register
  - send email
  - generate otp

- seasion 2
  - refactor send email
  - verify an account switch isVerified to true
  - login and pass token using cookie
  - resend otp

- seasion 3
  - customize app error
  - intro to Dependency inversion principle [class] solid
  
- seasion 4
  - rest password

------------




















