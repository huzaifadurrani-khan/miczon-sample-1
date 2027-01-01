// Height of the front hill in the game picture, every 24 units from left to right.
const Y = [812, 804, 800, 796, 792, 790, 792, 790, 785, 783, 783, 782, 781, 785, 792, 796, 798, 801, 802, 799, 794, 793, 794, 793, 793, 798, 801, 800, 799, 801, 803, 803, 806, 815, 822, 827, 832, 838, 838, 834, 832, 832, 829, 826, 826, 826, 822, 815, 811, 806, 799, 794, 794, 797, 798, 799, 803, 804, 800, 797, 797];
export const ground = (x) => { const k = Math.max(0, Math.min(Y.length - 1.001, x / 24)), i = Math.floor(k); return Y[i] + (Y[i + 1] - Y[i]) * (k - i); };
