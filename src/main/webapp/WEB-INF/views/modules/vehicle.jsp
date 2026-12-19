
<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>

<%@ taglib prefix="c" uri="jakarta.tags.core" %>

<div class="customer-section">

    <h2>Vehicle Management</h2>
    <p>Manage all registered vehicles.</p>

    <h3>Add New Vehicle</h3>

    <form action="${pageContext.request.contextPath}/admin/vehicle/save"
          method="post"
          class="customer-form">

        <div class="form-group">
            <label>Vehicle Number</label>
            <input type="text"
                   name="vehicleNumber"
                   placeholder="Example: MH12AB1234"
                   required>
        </div>

        <div class="form-group">
            <label>Vehicle Type</label>
            <select name="vehicleType" required>
                <option value="">Select Vehicle Type</option>
                <option value="Car">Car</option>
                <option value="Bike">Bike</option>
                <option value="Other">Other</option>
            </select>
        </div>

        <div class="form-group">
            <label>Select Customer</label>
            <select name="customerId" required>
                <option value="">Select Customer</option>

                <c:forEach items="${customerList}" var="customer">
                    <option value="${customer.customerId}">
                        ${customer.firstName}
                        ${customer.lastName}
                        - ${customer.phone1}
                    </option>
                </c:forEach>

            </select>
        </div>

        <div class="form-group full-width">
            <button type="submit" class="save-btn">
                Save Vehicle
            </button>
        </div>

    </form>

</div>

<div class="customer-section">

    <h2>Registered Vehicles</h2>
    <p>View all vehicles registered in the system.</p>

    <table>
        <thead>
            <tr>
                <th>ID</th>
                <th>Vehicle Number</th>
                <th>Vehicle Type</th>
                <th>Customer Name</th>
                <th>Action</th>
            </tr>
        </thead>

        <tbody>
            <c:forEach items="${vehicles}" var="vehicle">
                <tr>
                    <td>${vehicle.vehicleId}</td>
                    <td>${vehicle.vehicleNumber}</td>
                    <td>${vehicle.vehicleType}</td>

                    <td>
                        ${vehicle.customer.firstName}
                        ${vehicle.customer.lastName}
                    </td>

                    <td>
                       <a href="${pageContext.request.contextPath}/admin/vehicle/edit/${vehicle.vehicleId}"
                          class="edit-btn">
                                Edit
                       </a>

          <form action="${pageContext.request.contextPath}/admin/vehicle/delete/${vehicle.vehicleId}"
          method="post"
          style="display:inline;"
          onsubmit="return confirm('Are you sure you want to delete this vehicle?');">

        <button type="submit" class="delete-btn">
            Delete
        </button>

    </form>
</td>
                </tr>
            </c:forEach>

            <c:if test="${empty vehicles}">
                <tr>
                    <td colspan="5">No vehicles registered yet.</td>
                </tr>
            </c:if>
        </tbody>
    </table>

</div>
