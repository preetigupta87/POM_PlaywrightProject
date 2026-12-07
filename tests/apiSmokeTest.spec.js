const {test, expect} = require ('@playwright/test');
const{envConfig} = require ('../Config/env.js');
const{AuthURL} = require('../api/c01_TokenGenerte.js');
const{crud_cases} = require('../api/c02_BookingCRUD.js');
const{freshData, UpdatedData,} = require('../data/bookingData.js');

test.describe('Run the Crud', ()=>{
test('@smoke -case01- Generate the Token', async ({request})=>{

    const AuthURL_obj = new AuthURL(request, envConfig.baseUrl, envConfig.apiPrefix);
   const {j_resp, token} = await AuthURL_obj.TokenGeneration_Function( 
        envConfig.credentials.username,
        envConfig.credentials.password);
    console.log('token ID is ->', token);    
});

test('@smoke-test02 - Create booking and save the bookig ID', async({request})=>{

const AuthURL_obj1 = new AuthURL(request, envConfig.baseUrl, envConfig.apiPrefix);


        const crud_cases_obj1 = new crud_cases(request, envConfig.baseUrl, envConfig.apiPrefix);
        const {token} = await AuthURL_obj1.TokenGeneration_Function(envConfig.credentials.username,
        envConfig.credentials.password);
        const newbookig_01 = await crud_cases_obj1.CreateBooking(freshData(1));
        const responseBody = await newbookig_01.text();
        expect(newbookig_01.ok(), `Booking API returned ${newbookig_01.status()}: ${responseBody}`).toBeTruthy();
        const Jboday = JSON.parse(responseBody);
        const BookingID = Jboday.bookingid;
        console.log('json body is - >', Jboday);
        console.log('booking Id is ->',BookingID);

});

});

/* npx playwright test tests/apiSmokeTest.spec.js  */

