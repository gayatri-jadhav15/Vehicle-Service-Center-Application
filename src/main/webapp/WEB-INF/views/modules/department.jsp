<%@ taglib prefix="c" uri="jakarta.tags.core" %>

<div class="customer-section">

    <h2>Department Management</h2>

    <!-- Add Department Form -->

    <h3>Add New Department</h3>

    <form action="${pageContext.request.contextPath}/admin/department/save"
          method="post" class="customer-form">

        <div class="form-group">

            <label>Department Name</label>

            <input type="text"
                   name="departmentName"
                   placeholder="Enter Department Name"
                   required>

        </div>

        <div class="full-width">

            <button type="submit" class="save-btn">
                Save Department
            </button>

        </div>

    </form>


    <!-- Department Records -->

    <h3>Department Records</h3>

    <table>

        <thead>

            <tr>
                <th>ID</th>
                <th>Department Name</th>
                <th>Action</th>
            </tr>

        </thead>

        <tbody>

            <c:forEach items="${departments}" var="department">

                <tr>

                    <td>${department.departmentId}</td>

                    <td>${department.departmentName}</td>

                    <td>

                        <a href="${pageContext.request.contextPath}/admin/department/edit/${department.departmentId}"
                           class="edit-btn">
                            Edit
                        </a>

                        <form action="${pageContext.request.contextPath}/admin/department/delete/${department.departmentId}"
                              method="post"
                              style="display:inline;"
                              onsubmit="return confirm('Are you sure you want to delete this department?');">

                            <button type="submit" class="delete-btn">
                                Delete
                            </button>

                        </form>

                    </td>

                </tr>

            </c:forEach>

        </tbody>

    </table>

</div>
