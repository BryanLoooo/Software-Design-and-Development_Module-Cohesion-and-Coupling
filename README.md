## 📘 README.md

````markdown
# 🧩 Software Design and Development – Module Cohesion, Coupling & Unit Testing

This project focuses on demonstrating **modular design principles** in software engineering, emphasizing **module cohesion**, **coupling**, and **unit testing** using **JavaScript**.  
It provides a detailed analysis of how functions interact, share data, and maintain independence, ensuring clean architecture and maintainable code.

---

## 🎯 Objectives

- To analyze **module coupling** (how modules depend on one another).
- To evaluate **module cohesion** (how closely related the functions within a module are).
- To demonstrate **data flow**, **common environment coupling**, and **function interdependence**.
- To implement **unit testing** for mathematical and functional validation.

---

## 🧱 Project Structure

| Component | Description |
|------------|-------------|
| `CouplingAnalysis.js` | Demonstrates data coupling and environment coupling among functions. |
| `CohesionAnalysis.js` | Shows examples of communicational and sequential cohesion. |
| `UnitTests.js` | Contains unit tests for trigonometric and arithmetic functions. |
| `README.md` | Documentation for project overview and usage. |

---

## ⚙️ Key Concepts

### 🧩 Module Coupling
- **Common Environment Coupling** – Functions like `checkAdjacentRowValues()` and `checkAdjacentDiagonalValues()` access a shared data source `initialMatrix` to verify game state consistency:contentReference[oaicite:0]{index=0}.
- **Data Coupling** – `getRightDiagonal()` passes processed data to `checkAdjacentDiagonalValues()`, forming a clear data-driven relationship between modules:contentReference[oaicite:1]{index=1}.

### 🧠 Module Cohesion
- **Communicational Cohesion** – Functions within a module operate on the same dataset (`initialMatrix`), updating shared structures consistently:contentReference[oaicite:2]{index=2}.
- **Sequential Cohesion** – Functions such as `gameOverCheck()` use results from earlier computations (`truthCount`) to determine game status:contentReference[oaicite:3]{index=3}.

---

## 🧪 Unit Testing Overview

Unit tests are implemented to validate correctness and reliability of key functions:

| Function | Description | Expected Output |
|-----------|--------------|-----------------|
| `cos(x)` | Verifies cosine values for inputs | Matches `Math.cos(x)` |
| `sin(x)` | Tests sine function accuracy | Matches `Math.sin(x)` |
| `tan(x)` | Tests tangent with positive and negative inputs | Matches `Math.tan(x)` |
| `sqrt(x)` | Validates square root outputs | Matches `Math.sqrt(x)` |
| `ln(x)` | Tests natural log calculations | Matches `Math.log(x)` |
| `exp(x)` | Validates exponential results | Matches `Math.exp(x)` |
| `square(x)` | Checks positive and negative squaring | Matches `x * x` |:contentReference[oaicite:4]{index=4}  

Each function was tested by initializing inputs, executing the function, and comparing the output to expected mathematical results. Any mismatch triggers a descriptive error message.

---

## 📊 Analysis Summary

- Coupling and cohesion principles applied correctly improve **modularity** and **code clarity**.  
- Functions demonstrate **data reuse** while minimizing **tight interdependence**.  
- Unit testing ensures **functional reliability** across all mathematical modules.  
- The project emphasizes how **structured programming** improves maintainability and scalability.

---

## ▶️ How to Run

### 1. Clone the Repository
```bash
git clone https://github.com/BryanLoooo/Software-Design-and-Development_Module-Cohesion-and-Coupling.git
cd Software-Design-and-Development-Analysis
````

### 2. Run the Program

```bash
node CouplingAnalysis.js
```

### 3. Run Unit Tests

```bash
node UnitTests.js
```

---

## 📚 Technologies Used

* **JavaScript (Node.js)**
* **VS Code**
* **Manual and Automated Testing Frameworks**
* **Mathematical Validation Algorithms**

---

## 📈 Learning Outcomes

* Understand the **balance between coupling and cohesion**.
* Learn how **data coupling** affects module interaction.
* Implement **unit testing** for mathematical accuracy.
* Build awareness of **software design patterns** for maintainable code.

---