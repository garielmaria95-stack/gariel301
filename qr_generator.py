# QR generator for the invitation URL.
# Usage:
# python qr_generator.py --url https://gariel30.vercel.app --out qr.png
import qrcode, argparse
parser = argparse.ArgumentParser()
parser.add_argument('--url', required=True)
parser.add_argument('--out', default='qr.png')
args = parser.parse_args()
img = qrcode.make(args.url)
img.save(args.out)
print('Saved', args.out)
