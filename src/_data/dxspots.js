const fetch=require("node-fetch");
module.exports=async()=>{
  const res=await fetch("https://reversebeacon.net/spots.php?format=json");
  const data=await res.json();
  return data.slice(0,20);
};
