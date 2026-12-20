type TErrorDetail = {
  field: string;
  message: string;
};

class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public errors?: TErrorDetail[],
  ) {
    super(message);
    this.name = "AppError";
  }
}

export type { TErrorDetail };
export default AppError;
