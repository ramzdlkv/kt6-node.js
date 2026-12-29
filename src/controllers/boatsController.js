import Boat from "../models/Boats.js";
import fileService from "../services/fileService.js";

export default new class BoatController {
    async CreateBoat(req, res) {
        try {
            const { name, capacity, pricePerDay, status, categoryId } = req.body;

            const imagesPath = [];

            if (req.files && req.files.images) {

                const files = Array.isArray(req.files.images) ? req.files.images : [req.files.images];

                for (const file of files) {

                    let checkFile = await fileService.saveFile(file);

                    imagesPath.push(checkFile);
                }
            }

            const newBoat = await Boat.create({
                name, capacity, pricePerDay, status, categoryId, images: imagesPath
            });
            res.status(200).json(newBoat);
        } catch (err) {
            console.log("Ошибка при добавлении лодки: " + err);
        }
    }

    async GetBoats(req, res) {
        try {
            const { categoryId, capacity, status, price } = req.query;
            const filters = {};

            if (categoryId) filters.categoryId = categoryId;
            if (status) filters.status = status;

            if (capacity !== undefined && capacity !== "") {
                const capacityValue = Number(capacity);
                if (!Number.isFinite(capacityValue)) {
                    return res.status(400).json({ message: "Параметр capacity должен быть числом" });
                }
                filters.capacity = capacityValue;
            }

            if (price !== undefined && price !== "") {
                const priceValue = Number(price);
                if (!Number.isFinite(priceValue)) {
                    return res.status(400).json({ message: "Параметр price должен быть числом" });
                }
                filters.pricePerDay = priceValue;
            }

            const boats = await Boat.find(filters);
            res.status(200).json(boats);
        } catch (err) {
            console.log("Ошибка при получении лодок: " + err);
        }
    }

    async GetBoat(req, res) {
        try {
            const { id } = req.params
            const boat = await Boat.findById(id)
            res.status(200).json(boat)
        } catch (err) {
            console.log("Ошибка при получении лодки: " + err);
        }
    }

    async DeleteBoat(req, res) {
        try {
            const { id } = req.params
            const boat = await Boat.findByIdAndDelete(id)
            res.status(200).json(boat)
        } catch (err) {
            console.log("Ошибка при удалении лодки: " + err);
        }
    }

    async UpdateBoat(req, res) {
        try {
            const { id } = req.params
            const { name, capacity, pricePerDay, status, categoryId } = req.body

            const boat = await Boat.findByIdAndUpdate(id, { name, capacity, pricePerDay, status, categoryId })

            if (boat) {
                res.json(boat)
            }
            res.send("Такая лодка не найдена")
        } catch (err) {
            console.log("Ошибка при обновлении лодки: " + err);
        }
    }
}