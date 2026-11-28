DataBase Design


* user
    - name -> string - required - minLength: 3 - max length 20, trim: true
        - email -> string - required - minLength: 3 - max length 20, trim: true - lowercase:true -  unique
        - password string - in-case provider - require , 
        - provider  [google , facebook ,local]
        - isDeleted -- boolean - default false
        - isVerified -- boolean - default false
        - dob   -- date
        - gender -- string 
        - createAt -- date
        - updateAt -- date


---------------------
* message
    - content 
        - receiver 
        - sender 
        - isDeleted
        - createAt
        - updateAt


-----------------------
* OTP
    - email
    - code
    - expiresAt
    - createAt
    - attempts --
