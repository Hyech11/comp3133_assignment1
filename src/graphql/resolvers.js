const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");
const Employee = require("../models/Employee");
const DateScalar = require("./scalars/Date");

function signToken(user) {
    return jwt.sign(
        { uid: user._id.toString(), username: user.username, email: user.email },
        process.env.JWT_SECRET,
        { expiresIn: "2h" }
    );
}

module.exports = {
    Date: DateScalar,

    Query: {
        // 2) Login
        login: async (_, { input }) => {
            const { usernameOrEmail, password } = input;

            const user = await User.findOne({
                $or: [{ username: usernameOrEmail }, { email: usernameOrEmail }],
            });

            if (!user) throw new Error("Invalid credentials");

            const ok = await bcrypt.compare(password, user.password);
            if (!ok) throw new Error("Invalid credentials");

            const token = signToken(user);
            return { token, user };
        },

        // 3) Get all employees
        getAllEmployees: async () => {
            return Employee.find().sort({ created_at: -1 });
        },

        // 5) Search employee by eid
        getEmployeeByEid: async (_, { eid }) => {
            return Employee.findById(eid);
        },

        // 8) Search by designation/department
        searchEmployees: async (_, { designation, department }) => {
            const filter = {};
            if (designation) filter.designation = designation;
            if (department) filter.department = department;
            return Employee.find(filter).sort({ created_at: -1 });
        },
    },

    Mutation: {
        // 1) Signup
        signup: async (_, { input }) => {
            const { username, email, password } = input;

            const existing = await User.findOne({ $or: [{ username }, { email }] });
            if (existing) throw new Error("User already exists (username/email taken)");

            const hashed = await bcrypt.hash(password, 10);

            const user = await User.create({
                username,
                email,
                password: hashed,
            });

            return user;
        },

        // 4) Add employee
        addEmployee: async (_, { input }) => {
            if (input.salary < 1000) throw new Error("Salary must be >= 1000");

            const emp = await Employee.create(input);
            return emp;
        },

        // 6) Update employee by eid
        updateEmployeeByEid: async (_, { eid, input }) => {
            if (input.salary != null && input.salary < 1000) {
                throw new Error("Salary must be >= 1000");
            }

            const updated = await Employee.findByIdAndUpdate(eid, input, {
                new: true,
                runValidators: true,
            });

            if (!updated) throw new Error("Employee not found");
            return updated;
        },

        // 7) Delete employee by eid
        deleteEmployeeByEid: async (_, { eid }) => {
            const deleted = await Employee.findByIdAndDelete(eid);
            return !!deleted;
        },
    },
};