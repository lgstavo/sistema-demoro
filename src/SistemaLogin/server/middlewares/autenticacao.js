const jwt = require('jsonwebtoken');


function checkToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Pega só o token, tira a palavra "Bearer"

    if (!token) {
        return res.status(401).json({ msg: "Acesso negado!" });
    }

    try {
        req.user = jwt.verify(token, process.env.SECRET, { algorithms: ['HS256'] });
    } catch (error) {
        return res.status(401).json({ msg: "Token inválido!" });
    }

    next();
}

const exigirPapel = (papel) => (req, res, next) =>
    req.user.role === papel ? next() : res.status(403).json({msg: "Você não tem permissão para isso"});

module.exports = {checkToken, exigirPapel};