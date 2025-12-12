import bcrypt from 'bcrypt'
 
export const hashpass = async(password)=>{

    try{

        const saltRound=10;
        const hashpassword=await bcrypt.hash(password,saltRound);
        return hashpassword

    }catch(error){
        console.log(error);
    }
}

export const compass=async(password,hashpassword)=>{
    try{

        return bcrypt.compare(password,hashpassword);

    }catch(error){
         console.log(error);
    }
}

