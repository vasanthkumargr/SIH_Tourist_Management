export default async function UserIdMonitor({
    params,
}:{
    params:Promise<{userId:string}>;
}){
    const userId =(await params).userId;
    return(
        <>
            <div>
                {userId}
            </div>
        </>
    );

}