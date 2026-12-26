import http from 'k6/http';
import { check } from 'k6';

//export const options = {
//  scenarios: {
//    baseline: { executor: 'constant-vus', vus: 200, duration: '60s' },
//  },
//};

//export const options = {
//    scenarios: {
//        keyset_load: {
//            executor: 'constant-arrival-rate', //giữ cố định tần suất khởi tạo lượt chạy mới theo thời gian
//            rate: 1500, // mục tiêu số lần iterations chạy theo timeUnit
//            timeUnit: '1s',
//            duration: '60s',
//            preAllocatedVUs: 200, //k6 sẽ khởi tạo sẵn 200 Virtual Users (VUs - người dùng ảo) để tiết kiệm tài nguyên CPU/RAM và sẵn sàng bắn request ngay lập tức ở giây đầu tiên.
//            maxVUs: 2000 //Nếu server phản hồi chậm khiến 200 VUs ban đầu bị kẹt, k6 sẽ tự động tạo thêm VUs lên tối đa 2.000 VUs để đảm bảo giữ vững nhịp độ rate/timeUnit
//        }
//    }
//};

export const options = {
    scenarios: {
        keyset_load: {
            executor: 'ramping-arrival-rate',
            startRate: 200,
            timeUnit: '1s',
            preAllocatedVUs: 200,
            maxVUs: 1000,
            stages: [
                { target: 300, duration: '15s' },
                { target: 500, duration: '20s' },
                { target: 700, duration: '20s' },
                { target: 900, duration: '15s' },
            ],
        },
    },
};


export default function () {
  const page = Math.floor(Math.random() * 100);
  const base = __ENV.BASE_URL || 'http://localhost:8081';
  const res = http.get(`${base}/api/inventory/cached?warehouseCode=WH-1&page=${page}&size=50`);
  check(res, { 'optimized list is 200': (r) => r.status === 200 });
}
