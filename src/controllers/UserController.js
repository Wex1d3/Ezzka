import User from "../models/User.js";
import passwordService from "../services/passwordService.js";
import tokenService from "../services/tokenService.js";

class UserController {

  async register(req, res) {
    try {
      const { firstName, lastName, email, password } = req.body;

      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ message: "Пользователь с такой почтой уже существует" });
      }


      const hash = await passwordService.hashPassword(password);

      const newUser = await User.create({
        firstName,
        lastName,
        email,
        password: hash,
      });


      const token = tokenService.generateToken(newUser._id);

      res.status(201).json({
        token,
        user: {
          id: newUser._id,
          firstName: newUser.firstName,
          lastName: newUser.lastName,
          email: newUser.email,
          avatar: newUser.avatar,
          role: newUser.role,
        },
      });
    } catch (err) {
      res.status(500).json({ message: "Ошибка при регистрации: " + err.message });
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ message: "Email и пароль обязательны" });
      }

      const user = await User.findOne({ email }).select("+password");
      if (!user) {
        return res.status(400).json({ message: "Неверные данные" });
      }


      const isPassword = await passwordService.comparePassword(password, user.password);
      if (!isPassword) {
        return res.status(400).json({ message: "Неверные данные" });
      }


      const token = tokenService.generateToken(user._id);

      res.status(200).json({
        token,
        user: {
          id: user._id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          avatar: user.avatar,
          role: user.role,
        },
      });
    } catch (err) {
      res.status(500).json({ message: "Ошибка при авторизации: " + err.message });
    }
  }

  async getProfile(req, res) {
    try {

      const user = await User.findById(req.user._id);
      if (!user) return res.status(404).json({ message: "Пользователь не найден" });

      res.status(200).json({
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        avatar: user.avatar,
        role: user.role,
      });
    } catch (err) {
      res.status(500).json({ message: "Ошибка: " + err.message });
    }
  }

  async updateProfile(req, res) {
    try {
      const { firstName, lastName, email, password } = req.body;

      const updateData = {};
      if (firstName) updateData.firstName = firstName;
      if (lastName) updateData.lastName = lastName;
      if (email) updateData.email = email;
      if (password) updateData.password = await passwordService.hashPassword(password);

      const updatedUser = await User.findByIdAndUpdate(req.user._id, updateData, { new: true });
      if (!updatedUser) {
        return res.status(404).json({ message: "Пользователь не найден" });
      }

      res.status(200).json({
        message: "Профиль обновлён",
        user: {
          id: updatedUser._id,
          firstName: updatedUser.firstName,
          lastName: updatedUser.lastName,
          email: updatedUser.email,
          avatar: updatedUser.avatar,
          role: updatedUser.role,
        },
      });
    } catch (err) {
      res.status(500).json({ message: "Ошибка: " + err.message });
    }
  }
}

export default new UserController();