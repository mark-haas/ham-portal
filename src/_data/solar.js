const fetch=require("node-fetch");
module.exports=async()=>{
  const res=await fetch("https://services.swpc.noaa.gov/products/summary/solar-wind.json");
  return await res.json();
};
