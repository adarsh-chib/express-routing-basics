
const data = [];

export const getuserdata =  (req, res)=>{
    res.json(data);
}

export const getuserdataId = (req, res) =>{
    const id = Number(req.params.id);
    
    const finding_number = data.find((data)=> data.id === id);

    if(!finding_number){
        return res.status(404).send('data not found');
    }
    res.send(finding_number);
}

export const postuserData = (req, res) =>{
    const user = req.body;
    data.push(user);
    res.send('data has been posted');
}
