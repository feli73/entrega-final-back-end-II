import UserDto from '../../Dto/userDto.js';

class SessionController{
    constructor(){   }


   getSession = (req, res) => {
     const safeUser = new UserDto(req.user);   
     res.json({  
        status: "success",
        user: safeUser
     });

    }

   
}



const sessionController = new SessionController();

export default sessionController;