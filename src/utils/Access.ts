const AccessOperateur = (auth: any): boolean => {
    return auth && (auth.role === 'operateur');
}



const AccessAdmin = (auth: any): boolean => {
    return auth && auth.role === 'Admin';
}



const Access = (auth: any, role: string): boolean => {
    console.log(auth.role)
    switch (role) {
        case 'operateur':
            return AccessOperateur(auth)
            break;
        case 'admin':
            return AccessAdmin(auth)
            break;
        default:
            return false
            break;
    }
}


export default Access;