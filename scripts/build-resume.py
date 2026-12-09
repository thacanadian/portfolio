from pathlib import Path
import re,html
from reportlab.platypus import SimpleDocTemplate,Paragraph,Spacer
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.lib import colors
s=Path('app/resume/page.js').read_text()
s=s[s.index('<header'):s.index('</article>')]
styles=getSampleStyleSheet()
styles['Normal'].fontSize=9;styles['Normal'].leading=10.5
styles['Heading1'].fontSize=22;styles['Heading1'].textColor=colors.HexColor('#23583d')
styles['Heading2'].fontSize=12;styles['Heading2'].spaceBefore=7;styles['Heading2'].spaceAfter=4
styles['Heading3'].fontSize=10;styles['Heading3'].spaceBefore=5;styles['Heading3'].spaceAfter=3
story=[]
for tag,body in re.findall(r'<(h1|h2|h3|p)(?:\s[^>]*?)?>(.*?)</\1>',s,re.S):
 body=re.sub(r'<br\s*/>','<br/>',body)
 body=re.sub(r'<a[^>]*href="([^"]+)"[^>]*>',r'<link href="\1">',body).replace('</a>','</link>')
 body=body.replace('·',' / ').replace('—','-').replace('–','-').replace('’',"'")
 style={'h1':'Heading1','h2':'Heading2','h3':'Heading3','p':'Normal'}[tag]
 story.append(Paragraph(body,styles[style]));story.append(Spacer(1,2))
SimpleDocTemplate('public/noah-krynicki-resume.pdf',rightMargin=40,leftMargin=40,topMargin=24,bottomMargin=24,title='Noah Krynicki Resume',author='Noah Krynicki').build(story)
