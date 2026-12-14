# 阿桑教堂画作与摄影署名

所有随附图像均来自 Wikimedia Commons，拍摄地点为慕尼黑圣若望·内波穆克教堂（Asamkirche）。本地使用 Wikimedia 提供的等比例缩放 JPEG 文件，保留完整摄影构图。场景通过 UV 选区、曲面投影与实时照明呈现画作。图片及其在本项目中的纹理改编沿用下表所列许可，分发图片或其改编时请保留相应摄影署名、出处、变更说明及许可链接。

## 素材清单

| public/art 下的文件 | 本地尺寸 | 摄影者 | 作品及来源 | 许可 |
| --- | ---: | --- | --- | --- |
| ceiling.jpg | 3840 × 1861 | Berthold Werner | [München Sendlinger Straße 32 Asamkirche BW 2017-03-16 17-19-08](https://commons.wikimedia.org/wiki/File:M%C3%BCnchen_Sendlinger_Stra%C3%9Fe_32_Asamkirche_BW_2017-03-16_17-19-08.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| painting1.jpg | 960 × 1707 | Ricardalovesmonuments | [Asamkirche Mchn Wandgemälde 1](https://commons.wikimedia.org/wiki/File:Asamkirche_Mchn_Wandgem%C3%A4lde_1.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| painting2.jpg | 960 × 1707 | Ricardalovesmonuments | [Asamkirche Mchn Wandgemälde 2](https://commons.wikimedia.org/wiki/File:Asamkirche_Mchn_Wandgem%C3%A4lde_2.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| painting3.jpg | 1280 × 720 | Ricardalovesmonuments | [Asamkirche Mchn Wandgemälde 3](https://commons.wikimedia.org/wiki/File:Asamkirche_Mchn_Wandgem%C3%A4lde_3.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| painting4.jpg | 1280 × 960 | Ricardalovesmonuments | [Asamkirche Mchn Wandgemälde 4](https://commons.wikimedia.org/wiki/File:Asamkirche_Mchn_Wandgem%C3%A4lde_4.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |

## 画面朝向和取景参考

对照 [Berthold Werner 拍摄的中殿正面](https://commons.wikimedia.org/wiki/File:M%C3%BCnchen_Sendlinger_Stra%C3%9Fe_32_Asamkirche_BW_2017-03-16_17-10-25.jpg)，天顶照片右端的白鸽与金色光芒位于主祭坛上方。拍摄视线接近竖直，画心两侧保留了实体檐口，沿中轴有数个实景中的小暗点。为避免将照片里的檐口重复映到三维檐口上，可只取画心，再用模型收边。

以下数值是根据缩略图估计的建议取景范围，实际构图可根据画框形状微调。按 Three.js 普通 JPEG 的默认贴图方向，左下角为 (0, 0)。采用 sRGB 颜色空间，避免重复平铺。

| 文件 | U | V | 观察与建议 |
| --- | --- | --- | --- |
| ceiling.jpg | 0.09–0.87 | 0.25–0.75 | 由入口向祭坛 U 增大，面向祭坛由左墙向右墙 V 增大。V 沿横截面弧长映射，中部可少量扩展到 0.20–0.81。 |
| painting1.jpg | 0.15–0.85 | 0.12–0.85 | 圣母、圣婴与修士，竖幅。 |
| painting2.jpg | 0.15–0.85 | 0.12–0.85 | 天使群像，竖幅。上沿注意避开镜面与窗框。 |
| painting3.jpg | 0.23–0.77 | 0.10–0.67 | 面向祭坛右侧，画面下沿有栏杆。拱形画框中央可提高至 V 约 0.79。 |
| painting4.jpg | 0.22–0.81 | 0.32–0.75 | 面向祭坛左侧，下沿有门洞。拱形画框中央可提高至 V 约 0.85。 |


## Three.js

The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
