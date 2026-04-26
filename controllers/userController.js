import userModel from "../models/userModel.js";

export const createUser = async (req, res) => {
  try {
    const { name,email,age} = req.body;
    const creating = await userModel.create({ name,email,age });
    res.status(201).json({ message: "Created Successfully", creating });
  } catch (err) {
    console.log("Error", err);
    res.status(500).json({ message: "Error", err });
  }
};

export const getUser = async (req, res) => {
  try {
    const getting = await userModel.find();
    res.status(200).json({ message: "successfully fetched", getting });
  } catch (err) {
    console.log("Error", err);
    res.status(500).json({ message: "Error", err });
  }
};

export const gettingbyId = async (req,res)=>{

    try {
        const {userid} = req.params

        if(!userid){
        console.log('Something error',error);
        return  res.status(500).json({msg:"User ID not found"})
        }
        const getid = await userModel.findById(userid)
        console.log(getid);
        res.status(200).json({getid})
        
    } catch (error) {

        console.log('Something error',error);
        res.status(500).json({msg:"User ID not found"})
        
    }

}
export const deletebydata = async(req,res) =>{
    try {
        const {userid} = req.params
         if(!userid){
        console.log('Something error',error);
        return  res.status(500).json({msg:"User ID not found"})
        }
        const deleebyid = await userModel.findByIdAndDelete(userid)
        res.status(200).json({msg:"Successfully Deleted"})
        
    } catch (error) {

        console.log('Something error',error);
        res.status(500).json({msg:"User ID not found"})
        
    }
}

export const updatedata = async (req,res)=>{


    try {

    const {name,mobile,email} = req.body
    const {userid} = req.params
    const update = await userModel.findByIdAndUpdate(userid,{name,mobile,email})
    res.status(200).json({msg:"Updated"})
        
    } catch (error) {
         console.log('Something error',error);
        res.status(500).json({msg:error})
    }

}