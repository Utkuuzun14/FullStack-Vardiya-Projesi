require "test_helper"

class Api::V1::ShiftAssignmentsControllerTest < ActionDispatch::IntegrationTest
  test "should get create" do
    get api_v1_shift_assignments_create_url
    assert_response :success
  end
end
