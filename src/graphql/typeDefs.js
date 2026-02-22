const { gql } = require("apollo-server-express");

module.exports = gql`
  scalar Date

  type User {
    _id: ID!
    username: String!
    email: String!
    created_at: Date
    updated_at: Date
  }

  type Employee {
    _id: ID!
    first_name: String!
    last_name: String!
    email: String!
    gender: String
    designation: String!
    salary: Float!
    date_of_joining: Date!
    department: String!
    employee_photo: String
    created_at: Date
    updated_at: Date
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  input SignupInput {
    username: String!
    email: String!
    password: String!
  }

  input LoginInput {
    usernameOrEmail: String!
    password: String!
  }

  input AddEmployeeInput {
    first_name: String!
    last_name: String!
    email: String!
    gender: String
    designation: String!
    salary: Float!
    date_of_joining: Date!
    department: String!
    employee_photo: String
  }

  input UpdateEmployeeInput {
    first_name: String
    last_name: String
    email: String
    gender: String
    designation: String
    salary: Float
    date_of_joining: Date
    department: String
    employee_photo: String
  }

  type Query {
    # 2) Login
    login(input: LoginInput!): AuthPayload!

    # 3) Get all employees
    getAllEmployees: [Employee!]!

    # 5) Search employee by eid
    getEmployeeByEid(eid: ID!): Employee

    # 8) Search employees by designation/department
    searchEmployees(designation: String, department: String): [Employee!]!
  }

  type Mutation {
    # 1) Signup
    signup(input: SignupInput!): User!

    # 4) Add employee
    addEmployee(input: AddEmployeeInput!): Employee!

    # 6) Update employee by eid
    updateEmployeeByEid(eid: ID!, input: UpdateEmployeeInput!): Employee!

    # 7) Delete employee by eid
    deleteEmployeeByEid(eid: ID!): Boolean!
  }
`;