import Image from "next/image";

/** VaultViews wordmark, light version for the dark theme. */
export default function Logo({ height = 34 }: { height?: number }) {
  return (
    <Image
      src="/logo-light.png"
      alt="VaultViews"
      width={720}
      height={254}
      priority
      style={{ height, width: "auto", display: "block" }}
    />
  );
}
