async function main(){
 const port=Number(process.env.BIONIC_PORT||1234)
 if(!Number.isInteger(port)||port<1||port>65535)throw Error('Érvénytelen port.')
 const base='http://127.0.0.1:'+port+'/v1'
 const headers={'Content-Type':'application/json'}
 if(process.env.BIONIC_TOKEN)headers.Authorization='Bearer '+process.env.BIONIC_TOKEN
 const [, ,model,...words]=process.argv
 const body=JSON.stringify({model,messages:[{role:'user',content:words.join(' ')||'Mi az API egy mondatban?'}],stream:false})
 const res=await fetch(base+(model?'/chat/completions':'/models'),{
   headers,redirect:'error',signal:AbortSignal.timeout(90000),
   ...(model?{method:'POST',body}:{})
 })
 if(!res.ok)throw Error('HTTP '+res.status)
 const data=await res.json()
 const result=model?data.choices?.[0]?.message?.content:data.data?.map(m=>m.id).join('\n')
 if(!result)throw Error('Nincs modell vagy hiányzik a válasz.')
 console.log(result)
}
main().catch(e=>{console.error(e.message,e.cause?.message||'');process.exitCode=1})
