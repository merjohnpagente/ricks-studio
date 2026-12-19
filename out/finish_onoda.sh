#!/bin/sh
cd /public/ricks-studio
python3 src/videos/03_onoda/source/render_worker.py /public/ricks-studio/out/bundle_v /public/ricks-studio/out/frames 0 2851 200 >> /public/ricks-studio/out/render_frames.log 2>&1
echo "render worker exited rc=$? at $(date +%T)" >> /public/ricks-studio/out/finish.log
N=$(ls /public/ricks-studio/out/frames | wc -l)
echo "frames present: $N" >> /public/ricks-studio/out/finish.log
if [ "$N" -ge 2852 ]; then
  python3 src/engine/tools/assemble.py out/frames out/03_onoda_mix.wav out/Onoda_3D_Short.mp4 2852 >> out/finish.log 2>&1
  echo "assemble rc=$?" >> out/finish.log
  python3 src/engine/tools/final_check.py out/Onoda_3D_Short.mp4 public/onoda/voice.wav --master out/Onoda_3D_Short_master.mp4 >> out/finish.log 2>&1
  echo "final_check rc=$?" >> out/finish.log
  if [ -f out/Onoda_3D_Short_master.mp4 ]; then
    cp out/Onoda_3D_Short_master.mp4 /sdcard/Download/Onoda_3D_Short.mp4 && echo "copied to Download $(date +%T)" >> out/finish.log
  fi
fi
echo "finish script done $(date +%T)" >> out/finish.log
