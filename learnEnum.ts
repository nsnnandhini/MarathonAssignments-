enum Environment {
    Local,
    Developement,
    Staging,
    Production
}
function runTest(env:Environment):void{
    switch(env){
        case Environment.Local:
            console.log("The Local Environment is chosen")
            break
            case Environment.Staging:
            console.log("The Staging Environment is chosen")
            break
            case Environment.Developement:
            console.log("The Developement Environment is chosen")
            break
            case Environment.Production:
            console.log("The Production Environment is chosen")
            break
            default:
            console.log("Invalid Option")
            break
    }
}
    runTest(Environment.Local)
