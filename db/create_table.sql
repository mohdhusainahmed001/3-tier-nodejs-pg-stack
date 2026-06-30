CREATE TABLE onextel (
    employee_id INT PRIMARY KEY,
    job_role VARCHAR(100),
    salary DECIMAL(10,2)
);

INSERT INTO onextel (employee_id, job_role, salary)
VALUES
    (101, 'Software Engineer', 120000.00),
    (102, 'DevOps Engineer', 110000.00),
    (103, 'Data Analyst', 90000.00),
    (104, 'Product Manager', 130000.00),
    (105, 'QA Engineer', 85000.00);
