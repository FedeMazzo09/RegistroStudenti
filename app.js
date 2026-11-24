const express = require('express');
const webserverapp = express()
const port = 3000

webserverapp.get('/', (req, res) => {
  console.log("Arrivata richiesta, la stampo")
  console.log(req.rawHeaders[31])
  console.log(req.query.classe.toString())
  //res.send('Sei su:' + req.rawHeaders[31])
  if (req.rawHeaders[31] == '"Windows"'){
    res.send("Sei poverello")
  }else if (req.rawHeaders[31] == '"iOS"') {
    res.send("Sei riccooooo")
  }else{
    res.send("Sei dadi")
  }
})

webserverapp.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})