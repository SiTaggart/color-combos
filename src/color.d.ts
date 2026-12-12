import "color";

declare module "color" {
  interface ColorInstance {
    color: Array<number>;
    model: string;
    valpha: number;
  }
}
