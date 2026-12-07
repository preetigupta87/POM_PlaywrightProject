class crud_cases
{
constructor (request, bseurl, prefix)
{

    this.request = request;
    this.bseurl = bseurl;
    this.prefix = prefix;
}
get bookingURL()
{
return `${this.bseurl}${this.prefix}/booking`;
}

async CreateBooking(bodydata)
{
    return await this.request.post(this.bookingURL,
    {
        data: bodydata,
        headers : 
        {'Content-Type' : 'application/json'},
    });
}

}

module.exports = {crud_cases};