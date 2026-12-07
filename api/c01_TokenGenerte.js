class AuthURL{

constructor(request, baseURL, Prefix)
{
this.request = request;
this.baseURL = baseURL;
this.Prefix = Prefix;
}
async TokenGeneration_Function(username, password){

const response  = await this.request.post(`${this.baseURL}${this.Prefix}/auth/login`,{
data: {username, password},
headers: {'Content-Type' : 'application/json'},
});

let token = null;
  const setCookie = response.headers()['set-cookie'];
  if(setCookie && setCookie.includes('token='))
  {
token = setCookie.split('token=')[1].split(';')[0];
  }
  else{
    const jbody =  await response.json().catch(()=>({}));
    token = jbody.token;
    }
return { response, token };

}
}

module.exports= {AuthURL};

/* npx playwright test api/c01_TokenGenerte.js */ 