const fetch=require("node-fetch");
module.exports=async()=>{
  const res=await fetch("https://api.pota.app/spot/activator");
  return await res.json();
};
