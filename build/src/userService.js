"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.createUser = exports.getUserById = exports.getUsers = void 0;
const db_1 = __importDefault(require("./dbfile/db"));
const dbsetup_1 = require("./dbfile/dbsetup");
(0, dbsetup_1.createUsersTable)();
const getUsers = () => __awaiter(void 0, void 0, void 0, function* () {
    const response = yield db_1.default.query('SELECT * FROM users');
    return response.rows;
});
exports.getUsers = getUsers;
const getUserById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const response = yield db_1.default.query('SELECT * FROM users WHERE id = $1', [id]);
    return response.rows[0] || null;
});
exports.getUserById = getUserById;
const createUser = (name, email) => __awaiter(void 0, void 0, void 0, function* () {
    const response = yield db_1.default.query('INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *', [name, email]);
    return response.rows[0];
});
exports.createUser = createUser;
const updateUser = (id, name, email) => __awaiter(void 0, void 0, void 0, function* () {
    const response = yield db_1.default.query('UPDATE users SET name = $1, email = $2 WHERE id = $3 RETURNING *', [name, email, id]);
    return response.rows[0] || null;
});
exports.updateUser = updateUser;
const deleteUser = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const response = yield db_1.default.query('DELETE FROM users WHERE id = $1 RETURNING *', [id]);
    return response.rows[0] || null;
});
exports.deleteUser = deleteUser;
