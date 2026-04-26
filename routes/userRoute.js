import express from "express";
import { createUser,deletebydata,gettingbyId,getUser, updatedata } from "../controllers/userController.js";

const route = express.Router();

route.post("/create", createUser);
route.get("/fetch", getUser);
route.get("/gettingbyid/:userid",gettingbyId)
route.delete("/deletedata/:userid",deletebydata)
route.put("/updatedata/:userid",updatedata)

export default route;

//http://localhost:5000/api/user/create
//http://localhost:5000/api/user/fetch
//http://localhost:5000/api/user/gettingbyid/userid
//http://localhost:5000/api/user/deletedata/userid
//http://localhost:5000/api/user/updatedata/userid