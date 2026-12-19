
<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>

<%@ taglib prefix="c" uri="jakarta.tags.core" %>

<!-- Add Service Job Card -->

<div class="customer-section">

    <h2>Service Job Card Management</h2>
    <p>Create and manage vehicle service records.</p>

    <h3>Add New Service Job Card</h3>

    <form action="${pageContext.request.contextPath}/admin/serviceJobCard/save"
          method="post" class="customer-form">

        <div class="form-group">
            <label>Service Start Date</label>
            <input type="date" name="serviceStartDate" required>
        </div>

        <div class="form-group">
            <label>Service End Date</label>
            <input type="date" name="serviceEndDate">
        </div>

        <div class="form-group">
            <label>Service Type</label>

            <select name="serviceType" required>
                <option value="">Select Service Type</option>
                <option value="General Service">General Service</option>
                <option value="Oil Change">Oil Change</option>
                <option value="Repair">Repair</option>
                <option value="Brake Service">Brake Service</option>
                <option value="Other">Other</option>
            </select>
        </div>

        <div class="form-group">
            <label>Select Vehicle</label>

            <select name="vehicleId" required>
                <option value="">Select Vehicle</option>

                <c:forEach items="${vehicles}" var="vehicle">
                    <option value="${vehicle.vehicleId}">
                        ${vehicle.vehicleNumber}
                        - ${vehicle.vehicleType}
                    </option>
                </c:forEach>

            </select>
        </div>

        <!-- NEW: Assign Employee -->

        <div class="form-group">
            <label>Assign Employee</label>

            <select name="employeeId" required>
                <option value="">Select Employee</option>

                <c:forEach items="${employeeList}" var="employee">
                    <option value="${employee.employeeId}">
                        ${employee.firstName}
                        ${employee.lastName}
                    </option>
                </c:forEach>

            </select>
        </div>

        <div class="form-group full-width">
            <label>Service Description</label>

            <textarea name="serviceDescription"
                      rows="4"
                      placeholder="Enter service details..."
                      required></textarea>
        </div>

        <div class="form-group full-width">
            <button type="submit" class="save-btn">
                Save Service Job Card
            </button>
        </div>

    </form>

</div>


<!-- Display Service Job Cards -->

<div class="customer-section">

    <h2>Registered Service Job Cards</h2>
    <p>View all vehicle service records.</p>

    <table>

        <thead>
            <tr>
                <th>ID</th>
                <th>Vehicle Number</th>
                <th>Customer Name</th>
                <th>Service Type</th>

                <!-- NEW COLUMN -->
                <th>Assigned Employee</th>

                <th>Start Date</th>
                <th>End Date</th>
                <th class="description-column">Description</th>
                <th>Action</th>
            </tr>
        </thead>

        <tbody>

            <c:forEach items="${serviceJobCards}" var="jobCard">

                <tr>

                    <td>${jobCard.serviceId}</td>

                    <td>${jobCard.vehicle.vehicleNumber}</td>

                    <td>
                        ${jobCard.vehicle.customer.firstName}
                        ${jobCard.vehicle.customer.lastName}
                    </td>

                    <td>${jobCard.serviceType}</td>

                    <!-- NEW: Display Assigned Employee -->
                    <td>
                        ${jobCard.employee.firstName}
                        ${jobCard.employee.lastName}
                    </td>

                    <td>${jobCard.serviceStartDate}</td>

                    <td>${jobCard.serviceEndDate}</td>

                    <td class="description-column">
                        ${jobCard.serviceDescription}
                    </td>

                    <td class="action-buttons">

                        <a href="${pageContext.request.contextPath}/admin/serviceJobCard/edit/${jobCard.serviceId}"
                           class="edit-btn">
                            Edit
                        </a>

                        <form action="${pageContext.request.contextPath}/admin/serviceJobCard/delete/${jobCard.serviceId}"
                              method="post"
                              onsubmit="return confirm('Are you sure you want to delete this service job card?');">

                            <button type="submit" class="delete-btn">
                                Delete
                            </button>

                        </form>

                    </td>

                </tr>

            </c:forEach>

            <c:if test="${empty serviceJobCards}">
                <tr>
                    <td colspan="9">No service job cards available.</td>
                </tr>
            </c:if>

        </tbody>

    </table>

</div>
