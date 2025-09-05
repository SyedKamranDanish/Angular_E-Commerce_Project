export class User {
    userID?:number|undefined = 0
    userName:string=""
    userEmail:string=""
    userPassword:string=""
    userAddress:string=""

    constructor(
        userName:string,
        userEmail:string,
        userPassword:string,
        userAddress:string
    )
    {
        this.userName=userName;
        this.userEmail=userEmail;
        this.userPassword=userPassword;
        this.userAddress=userAddress;
    }
}
