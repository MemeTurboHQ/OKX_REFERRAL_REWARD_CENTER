const config = {
  baseUrl :"https://okxdex-api.memeturbo.fun/",
  router:{
    check:"check"
  }
}
async function requester(url: string, requestOptions: any) {
    try {
      return (await fetch(url, requestOptions)).json();
    } catch (e) {
      console.log("🐞 req error", e);
    }
  
    return false;
  }
  
  function request_method_get(headers: any) {
    var requestOptions = {
      method: "GET",
      headers: headers,
      redirect: "follow",
    };
    return requestOptions;
  }
  
  function request_method_post(bodys: any, headers: any) {
    var requestOptions = {
      method: "POST",
      headers: headers,
      body: bodys,
      redirect: "follow",
    };
  
    return requestOptions;
  }
  
  function request_get_unauth() {
    return request_method_get({});
  }

  
  function request_post_unauth(data: any) {
    var h = new Headers();
  
    h.append("Content-Type", "application/json");
  
    return request_method_post(JSON.stringify(data), h);
  }

  
  async function api_check(data:any) {
    try {
      return await requester(
        `${config.baseUrl+config.router.check}`,
        request_post_unauth(
            data
        ),
      );
    } catch (e) {
      console.error(e);
  
      return 0;
    }
  }
  export {
    api_check
  }