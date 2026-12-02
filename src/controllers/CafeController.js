import Cafe from "../models/Cafe.js";

class CafeController {

  async GetAll(req, res) {
    try {
      const cafes = await Cafe.find();
      res.status(200).json(cafes);
    } catch (err) {
      res.status(404).json({ message: "Ошибка при получении кофеен: " + err.message });
    }
  }

  async GetOne(req, res) {
    try {
      const { id } = req.params;
      if (!id) return res.status(400).json({ message: "ID не указан" });

      const cafe = await Cafe.findById(id);
      if (!cafe) return res.status(404).json({ message: "Кофейня не найдена" });

      res.status(200).json(cafe);
    } catch (err) {
      res.status(500).json({ message: "Ошибка при получении кофейни: " + err.message });
    }
  }

  async Create(req, res) {
    try {
      const { name, address, image, menu } = req.body;
      const cafe = await Cafe.create({
        name,
        address,
        image,
        menu,
        userId: req.user._id,
      });
      res.status(201).json(cafe);
    } catch (err) {
      res.status(400).json({ message: "Ошибка при создании кофейни: " + err.message });
    }
  }

  async Update(req, res) {
    try {
      const { id } = req.params;
      const { name, address, image, menu } = req.body;

      const cafe = await Cafe.findById(id);
      if (!cafe) return res.status(404).json({ message: "Кофейня не найдена" });

      if (cafe.userId.toString() !== req.user._id.toString()) {
        return res.status(403).json({ message: "Можно редактировать только свои кофейни" });
      }

      const updatedCafe = await Cafe.findByIdAndUpdate(
        id,
        { name, address, image, menu },
        { new: true }
      );

      res.status(200).json({ message: "Кофейня успешно обновлена", cafe: updatedCafe });
    } catch (err) {
      res.status(400).json({ message: "Ошибка при обновлении кофейни: " + err.message });
    }
  }

  async Delete(req, res) {
    try {
      const { id } = req.params;
      if (!id) return res.status(400).json({ message: "ID кофейни не указан" });

      const cafe = await Cafe.findById(id);
      if (!cafe) return res.status(404).json({ message: "Кофейня не найдена" });

      if (cafe.userId.toString() !== req.user._id.toString()) {
        return res.status(403).json({ message: "Можно удалять только свои кофейни" });
      }

      await Cafe.findByIdAndDelete(id);
      res.status(200).json({ message: "Кофейня успешно удалена" });
    } catch (err) {
      res.status(500).json({ message: "Ошибка при удалении кофейни: " + err.message });
    }
  }
}

export default new CafeController();