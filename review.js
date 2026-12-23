// Saves each review to Upstash Redis (list "cv:reviews").
export default async function handler(req,res){
  if(req.method!=='POST')return res.status(405).json({ok:false})
  const url=process.env.KV_REST_API_URL||process.env.UPSTASH_REDIS_REST_URL
  const token=process.env.KV_REST_API_TOKEN||process.env.UPSTASH_REDIS_REST_TOKEN
  if(!url||!token)return res.status(503).json({ok:false,error:'Storage not configured'})
  const b=req.body||{}
  if(b.website)return res.status(400).json({ok:false})
  if(!Number.isInteger(b.rating)||b.rating<1||b.rating>5)return res.status(400).json({ok:false})
  const text=(v,n)=>typeof v==='string'?v.trim().slice(0,n):''
  const review={rating:b.rating,picks:Array.isArray(b.picks)?b.picks.slice(0,6).map(p=>text(p,40)):[],note:text(b.note,500),name:text(b.name,60),at:new Date().toISOString()}
  try{
    const r=await fetch(`${url}/lpush/cv:reviews`,{method:'POST',headers:{Authorization:`Bearer ${token}`},body:JSON.stringify(review)})
    if(!r.ok)throw new Error(r.status)
    res.status(200).json({ok:true})
  }catch{res.status(502).json({ok:false})}
}
