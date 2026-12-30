# puts the seven look files of this folder into ../ds14-block.js (change them here, never in the block)
import os
os.chdir(os.path.dirname(os.path.abspath(__file__)));B='../ds14-block.js';s=open(B).read()
look="// ---- the look of the four (hair, faces, stage clothes, small jewellery): drawn from numbers and put on the new bodies when they are made\n"+''.join(open(f).read().rstrip()+'\n' for f in('hair.js','styles.js','art.js','wear.js','gene.js','face.js','sway.js'))
p=s.index("// ---- the look of the four");a=s.index("function ds14Tag(P,d)");open(B,'w').write(s[:p]+look+s[a:])
