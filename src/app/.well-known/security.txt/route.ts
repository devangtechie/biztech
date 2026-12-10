import { NextResponse } from "next/server";

export async function GET() {
  const content = `Contact: mailto:security@neoatom.in
Contact: tel:+91-8920829542
Expires: 2027-12-31T23:59:59.000Z
Encryption: https://neoatom.in/security
Acknowledgments: https://neoatom.in/security#hall-of-fame
Preferred-Languages: en, hi
Canonical: https://neoatom.in/.well-known/security.txt
Policy: https://neoatom.in/policies/privacy
`;

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
