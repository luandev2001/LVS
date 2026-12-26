import http from 'k6/http';
import { check } from 'k6';

//export const options = { vus: 1000, duration: '60s' };

export const options = {
    scenarios: {
        keyset_load: {
            executor: 'constant-arrival-rate', //giữ cố định tần suất khởi tạo lượt chạy mới theo thời gian
            rate: 1500, // mục tiêu số lần iterations chạy theo timeUnit
            timeUnit: '1s',
            duration: '60s',
            preAllocatedVUs: 200, //k6 sẽ khởi tạo sẵn 200 Virtual Users (VUs - người dùng ảo) để tiết kiệm tài nguyên CPU/RAM và sẵn sàng bắn request ngay lập tức ở giây đầu tiên.
            maxVUs: 2000 //Nếu server phản hồi chậm khiến 200 VUs ban đầu bị kẹt, k6 sẽ tự động tạo thêm VUs lên tối đa 2.000 VUs để đảm bảo giữ vững nhịp độ rate/timeUnit
        }
    }
};

//dropped_iterations (Số lượt chạy bị hủy bỏ). Chỉ xuất hiện khi dùng các executor như constant-arrival-rate. Nó đếm số lượt chạy bị k6 bỏ qua không thể khởi tạo đúng lịch trình vì toàn bộ maxVUs đều đang bận chờ server phản hồi.
export default function () {
  const base = __ENV.BASE_URL || 'http://localhost:8081';
  const res = http.get(`${base}/api/inventory/keyset?warehouseCode=WH-1&size=50`);
  check(res, { 'keyset list is 200': (r) => r.status === 200 });
}
