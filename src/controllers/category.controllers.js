import prisma from '../Config/db.js'
import * as yup from 'yup'

export class createCategory {
    async story(req, res) {
        const category = req.body
        console.log(category)
        try {
            // verifica se o tipo de dado é uma string 
            const validateSchema = yup.object({
                name: yup.string().required(),
            })
            validateSchema.validateSync(category, { abortEarly: false, strict: true}) //  Como strict foi definido, o padrão do Yup é não tentar converter/transformar os valores (sincrono)


            if(!validateSchema){
                console.error
                return res.status(422).json({mensagem: 'Unprocessable Content'})
            }

            // verifica se ja existe no banco de dados 
            const validation = await prisma.category.findUnique({
                where:{
                    name: category.name
                }
            })

            if(validation){
                console.error
                return res.status(409).json({Mensagem: 'Conflict'})
            }

            // cria a categoria 
            const now = new Date()
            const createCategory = await prisma.category.create({
                data:{
                    name: category.name,
                    created_at: now,
                    updated_at: now,
                },
            })
            res.status(201).json({Mensagem: createCategory})
        } catch (error) { 
            console.log(error)
            res.status(401).json({Mensagem: 'Unauthorized'})
        }
    }
}
