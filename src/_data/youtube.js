require("dotenv").config();
const fetch = require("node-fetch");
const API_KEY = process.env.YOUTUBE_API_KEY;
const QUERY = "ham radio OR amateur radio OR QRP OR morse code";
module.exports = async () => {
  const oneWeekAgo = new Date(Date.now()-7*24*60*60*1000).toISOString();
  const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&order=date&maxResults=12&q=${encodeURIComponent(QUERY)}&publishedAfter=${oneWeekAgo}&key=${API_KEY}`;
  const res = await fetch(url);
  const data = await res.json();
  return data.items.map(v=>({
    title:v.snippet.title,
    thumb:v.snippet.thumbnails.medium.url,
    url:`https://youtube.com/watch?v=${v.id.videoId}`,
    channel:v.snippet.channelTitle
  }));
};
