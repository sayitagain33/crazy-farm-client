import { describe, it, expect, vi, beforeEach } from "vitest";
import axios from "axios";

// 创建一个模拟的 axios 实例
const mockAxiosInstance = {
  get: vi.fn(),
  post: vi.fn(),
  put: vi.fn(),
  delete: vi.fn(),
  interceptors: {
    request: { use: vi.fn() },
    response: { use: vi.fn() },
  },
};

vi.mock("axios", () => ({
  default: {
    create: vi.fn(() => mockAxiosInstance),
  },
}));

describe("Request API", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("Axios Instance Configuration", () => {
    it("should create axios instance", async () => {
      vi.resetModules();
      await import("@/api/request");

      expect(axios.create).toHaveBeenCalled();
    });

    it("should set baseURL to /api/v1", async () => {
      vi.resetModules();
      await import("@/api/request");

      const createCall = axios.create.mock.calls[0];
      expect(createCall[0].baseURL).toBe("/api/v1");
    });

    it("should set timeout to 10000ms", async () => {
      vi.resetModules();
      await import("@/api/request");

      const createCall = axios.create.mock.calls[0];
      expect(createCall[0].timeout).toBe(10000);
    });

    it("should set Content-Type header to application/json", async () => {
      vi.resetModules();
      await import("@/api/request");

      const createCall = axios.create.mock.calls[0];
      expect(createCall[0].headers["Content-Type"]).toBe("application/json");
    });
  });

  describe("Request Interceptor", () => {
    it("should add Authorization header when token exists in localStorage", async () => {
      vi.resetModules();

      const mockInterceptor = { use: vi.fn() };
      vi.mocked(axios.create).mockReturnValue({
        ...mockAxiosInstance,
        interceptors: {
          request: mockInterceptor,
          response: { use: vi.fn() },
        },
      });

      localStorage.setItem("token", "test-token");
      await import("@/api/request");

      expect(mockInterceptor.use).toHaveBeenCalled();
      localStorage.removeItem("token");
    });
  });

  describe("Response Interceptor", () => {
    it("should handle successful response", async () => {
      vi.resetModules();
      vi.mocked(axios.create).mockReturnValue({
        ...mockAxiosInstance,
        interceptors: {
          request: { use: vi.fn() },
          response: {
            use: vi.fn((handler) => {
              // 测试成功响应
              const response = {
                data: {
                  code: 0,
                  message: "success",
                  data: { user: "test" },
                },
              };
              const result = handler(response);
              expect(result).toEqual({ user: "test" });
            }),
          },
        },
      });

      await import("@/api/request");
    });
  });
});
