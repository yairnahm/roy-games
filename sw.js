const CACHE_NAME = 'roy-games-v241';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './images/ui/bg_class.webp',
  './images/ui/bg_home.webp',
  './images/ui/bg_lab.webp',
  './images/ui/bg_meadow.webp',
  './images/ui/bg_play.webp',
  './images/ui/btn_continue.webp',
  './images/ui/btn_map.webp',
  './images/ui/btn_shelf.webp',
  './images/ui/btn_star.webp',
  './images/ui/btn_surprise.webp',
  './images/ui/cat_action.webp',
  './images/ui/cat_canvas.webp',
  './images/ui/cat_create.webp',
  './images/ui/cat_emotion.webp',
  './images/ui/cat_gemini.webp',
  './images/ui/cat_genius.webp',
  './images/ui/cat_lang.webp',
  './images/ui/cat_numbers.webp',
  './images/ui/cat_problem.webp',
  './images/ui/cat_solve.webp',
  './images/ui/cat_story.webp',
  './images/ui/cat_success.webp',
  './images/ui/cat_think.webp',
  './images/ui/cat_train.webp',
  './images/ui/cat_world.webp',
  './images/ui/robi_cheer.webp',
  './images/ui/robi_dance.webp',
  './images/ui/robi_point.webp',
  './images/ui/robi_think.webp',
  './images/ui/robi_thumb.webp',
  './images/ui/robi_wave.webp','./images/ui/phfill.webp','./images/ui/phsound.webp','./images/ui/phsort.webp','./images/ui/phbuild.webp','./images/ui/phrhyme.webp','./images/ui/phclap.webp','./images/ui/phread.webp','./images/ui/phswap.webp',
  './images/ui/balltrack.webp', './images/speed/ball.webp', './images/speed/ramp.webp', './images/speed/ramp_fix.webp', './images/speed/spring.webp', './images/speed/bucket.webp', './images/speed/funnel.webp', './images/speed/btn_go.webp', './images/speed/btn_reset.webp', './images/speed/bg_shop.webp',
  './images/story2/bear_a.webp', './images/story2/bear_b.webp', './images/story2/bear_c.webp', './images/story2/br_bad.webp', './images/story2/br_ok.webp', './images/story2/bt_bag.webp', './images/story2/bt_mud.webp', './images/story2/bt_skate.webp', './images/story2/candle_room.webp', './images/story2/cc_dirty.webp', './images/story2/cc_mud.webp', './images/story2/cf_hand.webp', './images/story2/cf_road.webp', './images/story2/cf_slow.webp', './images/story2/cf_spill.webp', './images/story2/cg_sun.webp', './images/story2/cl_paint.webp', './images/story2/cl_sand.webp', './images/story2/cn_btn.webp', './images/story2/cn_candle.webp', './images/story2/cn_flame.webp', './images/story2/cn_smoke.webp', './images/story2/cn_wind.webp', './images/story2/dc_bonk.webp', './images/story2/dc_fire.webp', './images/story2/dc_gate.webp', './images/story2/fs_alone.webp', './images/story2/fs_push.webp', './images/story2/fs_turns.webp', './images/story2/fx_bear.webp', './images/story2/fx_sand.webp', './images/story2/in_broom.webp', './images/story2/in_brush.webp', './images/story2/in_chair.webp', './images/story2/in_hammer.webp', './images/story2/in_pop.webp', './images/story2/in_stick.webp', './images/story2/it_kick.webp', './images/story2/it_throw.webp', './images/story2/key_ball2.webp', './images/story2/key_nofit.webp', './images/story2/key_plus2.webp', './images/story2/kit_a.webp', './images/story2/kit_b.webp', './images/story2/kit_c.webp', './images/story2/mu_astro.webp', './images/story2/mu_baby.webp', './images/story2/mu_box.webp', './images/story2/mu_cater.webp', './images/story2/mu_chef.webp', './images/story2/mu_chick.webp', './images/story2/mu_clown.webp', './images/story2/mu_driver.webp', './images/story2/mu_egg.webp', './images/story2/mu_fish.webp', './images/story2/mu_hat.webp', './images/story2/mu_meat.webp', './images/story2/mu_moon.webp', './images/story2/mu_pharaoh.webp', './images/story2/mu_pillows.webp', './images/story2/mu_pizza.webp', './images/story2/mu_salad.webp', './images/story2/mu_savanna.webp', './images/story2/mu_sea.webp', './images/story2/mu_shell.webp', './images/story2/mu_shoes.webp', './images/story2/mu_snow.webp', './images/story2/mu_stage.webp', './images/story2/mu_stones.webp', './images/story2/mu_tree.webp', './images/story2/mu_trunk.webp', './images/story2/mu_whale.webp', './images/story2/mu_wheels.webp', './images/story2/mu_wings.webp', './images/story2/ns_dry.webp', './images/story2/ns_wet.webp', './images/story2/num3.webp', './images/story2/ob_cake.webp', './images/story2/ob_car.webp', './images/story2/ob_dog.webp', './images/story2/ob_fish.webp', './images/story2/ob_gemgreen.webp', './images/story2/ob_gemred.webp', './images/story2/ob_parrot.webp', './images/story2/ob_teddy.webp', './images/story2/pup_a.webp', './images/story2/pup_b.webp', './images/story2/pup_c.webp', './images/story2/rs_box.webp', './images/story2/rs_kite.webp', './images/story2/rs_kitebox.webp', './images/story2/rs_ladder.webp', './images/story2/rs_rope.webp', './images/story2/sc_basket.webp', './images/story2/sc_cross.webp', './images/story2/sc_juice.webp', './images/story2/sc_milk.webp', './images/story2/sc_safe.webp', './images/story2/sc_vase.webp', './images/story2/st_cry.webp', './images/story2/st_hide.webp', './images/story2/st_wipe.webp', './images/story2/sy_build.webp', './images/story2/sy_flow.webp', './images/story2/sy_honey.webp', './images/story2/sy_jump.webp', './images/story2/sy_pool.webp', './images/story2/sy_pull.webp', './images/story2/sy_sit.webp', './images/story2/sy_smash.webp', './images/story2/sy_stone.webp', './images/story2/sy_torch.webp', './images/story2/sy_up.webp', './images/story2/sy_win.webp', './images/story2/tg_both.webp', './images/story2/tg_build.webp', './images/story2/tg_fight.webp', './images/story2/tg_grab.webp', './images/story2/tm_elephant.webp', './images/story2/tm_giraffe.webp', './images/story2/tm_squirrel.webp', './images/story2/tp_bunny.webp', './images/story2/tp_bunny2.webp', './images/story2/tp_kitten.webp', './images/story2/tp_kitten2.webp', './images/story2/tp_turtle.webp', './images/story2/tp_turtle2.webp', './images/story2/ux_fan.webp', './images/story2/ux_soaked.webp',
  './images/train3d/b_back.webp', './images/train3d/b_next.webp', './images/train3d/b_play.webp', './images/train3d/card_full.webp', './images/train3d/cd1.webp', './images/train3d/cd2.webp', './images/train3d/cd3.webp', './images/train3d/cd4.webp', './images/train3d/cs1.webp', './images/train3d/cs2.webp', './images/train3d/cs3.webp', './images/train3d/cs4.webp', './images/train3d/di1.webp', './images/train3d/di2.webp', './images/train3d/di3.webp', './images/train3d/di4.webp', './images/train3d/fo1.webp', './images/train3d/fo2.webp', './images/train3d/fo3.webp', './images/train3d/fo4.webp', './images/train3d/loco2.webp', './images/train3d/loco2_front.webp', './images/train3d/se1.webp', './images/train3d/se2.webp', './images/train3d/se3.webp', './images/train3d/se4.webp', './images/train3d/sky_candy.webp', './images/train3d/sky_castle.webp', './images/train3d/sky_dino.webp', './images/train3d/sky_forest.webp', './images/train3d/sky_sea.webp', './images/train3d/sky_snow.webp', './images/train3d/sky_space.webp', './images/train3d/sn1.webp', './images/train3d/sn2.webp', './images/train3d/sn3.webp', './images/train3d/sn4.webp', './images/train3d/sp1.webp', './images/train3d/sp2.webp', './images/train3d/sp3.webp', './images/train3d/sp4.webp', './images/train3d/st_candy.webp', './images/train3d/st_castle.webp', './images/train3d/st_dino.webp', './images/train3d/st_forest.webp', './images/train3d/st_sea.webp', './images/train3d/st_snow.webp', './images/train3d/st_space.webp', './images/ui/train3d.webp', './images/train3d/star.svg',
  './images/ui/pilot.webp', './images/pilot/b_door.webp', './images/pilot/b_drop.webp', './images/pilot/b_horn.webp', './images/pilot/b_prop.webp', './images/pilot/barn.webp', './images/pilot/boat.webp', './images/pilot/cabin.webp', './images/pilot/candy.webp', './images/pilot/castle.webp', './images/pilot/cottage.webp', './images/pilot/dino.webp', './images/pilot/hangar.webp', './images/pilot/joy.webp', './images/pilot/knob.webp', './images/pilot/light.webp', './images/pilot/mill.webp', './images/pilot/parcel.webp', './images/pilot/side.webp', './images/pilot/sock.webp', './images/pilot/storm.webp', './images/pilot/target.webp', './images/pilot/terminal.webp', './images/pilot/top.webp', './images/pilot/tower.webp', './images/pilot/truck.webp',
  './images/k3/bg_castle.webp',
  './images/k3/bg_party.webp',
  './images/k3/bg_royal.webp',
  './images/k3/bus.webp',
  './images/k3/bush.webp',
  './images/k3/cupcake.webp',
  './images/k3/fish.webp',
  './images/k3/hay.webp',
  './images/k3/honey.webp',
  './images/k3/lens.webp',
  './images/k3/mirror.webp',
  './images/k3/pillow.webp',
  './images/k3/plane.webp',
  './images/k3/pr_bun.webp',
  './images/k3/pr_dog.webp',
  './images/k3/pr_duck.webp',
  './images/k3/pr_horse.webp',
  './images/k3/strawb.webp',
  './images/k3/bg_stage.webp',
  './images/k3/bg_art.webp',
  './images/k3/bg_camp.webp',
  './images/k3/brush.webp',
  './images/k3/bucket.webp',
  './images/k3/cup.webp',
  './images/k3/easel.webp',
  './images/k3/foam.webp',
  './images/k3/lantern.webp',
  './images/k3/popcorn.webp',
  './images/k3/projector.webp',
  './images/k3/puz_farm.webp',
  './images/k3/puz_pond.webp',
  './images/k3/puz_sea.webp',
  './images/k3/puz_site.webp',
  './images/k3/sf_ball.webp',
  './images/k3/sf_bow.webp',
  './images/k3/sf_bowl.webp',
  './images/k3/sf_cake.webp',
  './images/k3/sf_cloud.webp',
  './images/k3/sf_man.webp',
  './images/k3/sf_oven.webp',
  './images/k3/sf_rain.webp',
  './images/k3/sf_two.webp',
  './images/k3/sky_fair.webp',
  './images/k3/t_bear.webp',
  './images/k3/t_bun.webp',
  './images/k3/t_cat.webp',
  './images/k3/t_cow.webp',
  './images/k3/t_dog.webp',
  './images/k3/t_eleph.webp',
  './images/k3/t_lion.webp',
  './images/k3/t_pig.webp',
  './images/k3/bg_work.webp',
  './images/k3/birdfam.webp',
  './images/k3/can.webp',
  './images/k3/chick.webp',
  './images/k3/crate.webp',
  './images/k3/crown.webp',
  './images/k3/dove.webp',
  './images/k3/hammer.webp',
  './images/k3/hat.webp',
  './images/k3/hen.webp',
  './images/k3/hippo.webp',
  './images/k3/hippo_e.webp',
  './images/k3/hippo_o.webp',
  './images/k3/horse.webp',
  './images/k3/pig.webp',
  './images/k3/sky_farm.webp',
  './images/k3/toolbox.webp',
  './images/k3/wand.webp',
  './images/k3/b_flame.webp', './images/k3/b_ladder.webp', './images/k3/basket.webp', './images/k3/cat_t.webp', './images/k3/cloud_s.webp', './images/k3/fly.webp', './images/k3/fly_b.webp', './images/k3/frog.webp', './images/k3/frog_o.webp', './images/k3/melon.webp', './images/k3/moon.webp', './images/k3/nest.webp', './images/k3/o_boat.webp', './images/k3/o_bone.webp', './images/k3/o_spec.webp', './images/k3/o_yarn.webp', './images/k3/p_bun.webp', './images/k3/p_bun_h.webp', './images/k3/p_cat.webp', './images/k3/p_cat_h.webp', './images/k3/p_dog.webp', './images/k3/p_dog_h.webp', './images/k3/p_duck.webp', './images/k3/p_duck_h.webp', './images/k3/p_hog.webp', './images/k3/p_hog_h.webp', './images/k3/p_owl.webp', './images/k3/p_owl_h.webp', './images/k3/pad.webp', './images/k3/r_blocks.webp', './images/k3/r_book.webp', './images/k3/r_books.webp', './images/k3/r_car.webp', './images/k3/r_chest.webp', './images/k3/r_coat.webp', './images/k3/r_crayon.webp', './images/k3/r_eleph.webp', './images/k3/r_paint.webp', './images/k3/r_pants.webp', './images/k3/r_robot.webp', './images/k3/r_shelf.webp', './images/k3/r_shirt.webp', './images/k3/r_socks.webp', './images/k3/r_vac.webp', './images/k3/r_ward.webp', './images/k3/rainbow.webp', './images/k3/ring.webp', './images/k3/sky_morn.webp', './images/k3/sky_night.webp', './images/k3/web.webp',
  './images/k3/apple.webp', './images/k3/b_anchor.webp', './images/k3/b_bell.webp', './images/k3/b_down.webp', './images/k3/b_shake.webp', './images/k3/b_siren.webp', './images/k3/bag.webp', './images/k3/bags.webp', './images/k3/bakery.webp', './images/k3/ball.webp', './images/k3/balloon.webp', './images/k3/banana.webp', './images/k3/barrel.webp', './images/k3/barrier.webp', './images/k3/bear.webp', './images/k3/beaver.webp', './images/k3/bell.webp', './images/k3/bench.webp', './images/k3/bricks.webp', './images/k3/bun.webp', './images/k3/bunny.webp', './images/k3/cake.webp', './images/k3/carrot.webp', './images/k3/chest.webp', './images/k3/chest_open.webp', './images/k3/cone.webp', './images/k3/cone_t.webp', './images/k3/cookie.webp', './images/k3/crumbs.webp', './images/k3/digger.webp', './images/k3/dolphin.webp', './images/k3/dump.webp', './images/k3/egg.webp', './images/k3/f_book.webp', './images/k3/f_fire.webp', './images/k3/f_flat.webp', './images/k3/f_house.webp', './images/k3/f_ice.webp', './images/k3/f_leaf.webp', './images/k3/f_school.webp', './images/k3/f_toy.webp', './images/k3/flowers.webp', './images/k3/fountain.webp', './images/k3/hook.webp', './images/k3/hydrant.webp', './images/k3/icecart.webp', './images/k3/isle1.webp', './images/k3/isle2.webp', './images/k3/isle3.webp', './images/k3/key1.webp', './images/k3/key2.webp', './images/k3/key3.webp', './images/k3/lamp.webp', './images/k3/lock.webp', './images/k3/mixer.webp', './images/k3/octopus.webp', './images/k3/orange.webp', './images/k3/parrot.webp', './images/k3/rac_back.webp', './images/k3/rac_run.webp', './images/k3/rac_sorry.webp', './images/k3/radio.webp', './images/k3/register.webp', './images/k3/rocks.webp', './images/k3/sky_city.webp', './images/k3/sky_site.webp', './images/k3/teddy.webp', './images/k3/tomato.webp', './images/k3/tractor.webp', './images/k3/tray.webp', './images/k3/tree.webp', './images/k3/whale.webp', './images/k3/wheel.webp', './images/k3/xmark.webp',
  './images/driver/bag_apple.webp', './images/driver/bag_blue.webp', './images/driver/bag_gift.webp', './images/driver/bag_red.webp', './images/driver/balloon.webp', './images/driver/bird.webp', './images/driver/bush.webp', './images/driver/butterfly.webp', './images/driver/clock.webp', './images/driver/cloud.webp', './images/driver/fence.webp', './images/driver/gauge.webp', './images/driver/grip.webp', './images/driver/kiosk.webp', './images/driver/lamp_green.webp', './images/driver/lamp_red.webp', './images/driver/lever.webp', './images/driver/needle.webp', './images/driver/planter.webp', './images/driver/stones.webp', './images/driver/trolley.webp', './images/driver/tulip.webp', './images/driver/watch.webp', './images/driver/bear.webp', './images/driver/bin.webp', './images/driver/blanket.webp', './images/driver/boot.webp', './images/driver/brake.webp', './images/driver/bridge.webp', './images/driver/broom.webp', './images/driver/cow.webp', './images/driver/doors.webp', './images/driver/ducks.webp', './images/driver/elephant.webp', './images/driver/gas.webp', './images/driver/glasses.webp', './images/driver/horn.webp', './images/driver/icecream.webp', './images/driver/light.webp', './images/driver/loco.webp', './images/driver/p_aba.webp', './images/driver/p_adi.webp', './images/driver/p_alin.webp', './images/driver/p_arya.webp', './images/driver/p_maor.webp', './images/driver/p_nitai.webp', './images/driver/p_ohad.webp', './images/driver/p_saba.webp', './images/driver/p_savta.webp', './images/driver/p_yahel.webp', './images/driver/p_yahli.webp', './images/driver/sandwich.webp', './images/driver/sheep.webp', './images/driver/sig_green.webp', './images/driver/sig_red.webp', './images/driver/sign.webp', './images/driver/tunnel.webp', './images/driver/umbrella.webp', './images/driver/wagon0.webp', './images/driver/wagon1.webp', './images/driver/wagon2.webp', './images/driver/water.webp', './images/driver/whistle.webp', './images/ui/traindrive.webp', './audio/conductor/at_candy.mp3', './audio/conductor/at_castle.mp3', './audio/conductor/at_dino.mp3', './audio/conductor/at_forest.mp3', './audio/conductor/at_sea.mp3', './audio/conductor/at_snow.mp3', './audio/conductor/at_space.mp3', './audio/conductor/doors.mp3', './audio/conductor/last.mp3', './audio/conductor/next_candy.mp3', './audio/conductor/next_castle.mp3', './audio/conductor/next_dino.mp3', './audio/conductor/next_forest.mp3', './audio/conductor/next_sea.mp3', './audio/conductor/next_snow.mp3', './audio/conductor/next_space.mp3', './audio/conductor/welcome.mp3',
  './images/roy/astro.webp', './images/roy/astro_bg.webp', './images/roy/astro_bit.webp', './images/roy/astro_body.webp', './images/roy/astro_face.webp', './images/roy/builder.webp', './images/roy/builder_bg.webp', './images/roy/builder_bit.webp', './images/roy/builder_body.webp', './images/roy/builder_face.webp', './images/roy/chef.webp', './images/roy/chef_bg.webp', './images/roy/chef_face.webp', './images/roy/detective.webp', './images/roy/detective_bg.webp', './images/roy/detective_bit.webp', './images/roy/detective_body.webp', './images/roy/detective_face.webp', './images/roy/doctor.webp', './images/roy/doctor_bg.webp', './images/roy/doctor_face.webp', './images/roy/driver.webp', './images/roy/driver_bg.webp', './images/roy/driver_face.webp', './images/roy/explorer.webp', './images/roy/explorer_bg.webp', './images/roy/explorer_face.webp', './images/roy/fire.webp', './images/roy/fire_bg.webp', './images/roy/fire_face.webp', './images/roy/hero.webp', './images/roy/hero_bg.webp', './images/roy/hero_face.webp', './images/roy/inventor.webp', './images/roy/inventor_bg.webp', './images/roy/inventor_face.webp', './images/roy/knight.webp', './images/roy/knight_bg.webp', './images/roy/knight_bit.webp', './images/roy/knight_body.webp', './images/roy/knight_face.webp', './images/roy/painter.webp', './images/roy/painter_bg.webp', './images/roy/painter_face.webp', './images/roy/pirate.webp', './images/roy/pirate_bg.webp', './images/roy/pirate_face.webp', './images/roy/police.webp', './images/roy/police_bg.webp', './images/roy/police_face.webp', './images/roy/robot.webp', './images/roy/robot_bg.webp', './images/roy/robot_face.webp', './images/roy/wizard.webp', './images/roy/wizard_bg.webp', './images/roy/wizard_face.webp',
  './images/ui/spfireman.webp', './images/speed/bg_street.webp', './images/speed/house0.webp', './images/speed/house1.webp', './images/speed/flame.webp', './images/speed/flame2.webp', './images/speed/flame3.webp', './images/speed/steam.webp', './images/speed/kitten.webp', './images/speed/puppy.webp', './images/speed/truck.webp', './images/speed/hydrant.webp', './images/freeze/stage.webp',
  './images/ui/spworm.webp', './images/ui/sprule.webp', './images/ui/sppeek.webp', './images/ui/spfruit.webp', './images/ui/spstars.webp', './images/ui/spfire.webp', './images/ui/spbubble.webp', './images/speed/apple.webp', './images/speed/apple_hole.webp', './images/speed/bg_garden.webp', './images/speed/bg_night.webp', './images/speed/bg_orchard.webp', './images/speed/bg_water.webp', './images/speed/bunny.webp', './images/speed/burrow.webp', './images/speed/hedgehog.webp', './images/speed/jar.webp', './images/speed/kiwi.webp', './images/speed/lemon.webp', './images/speed/melon.webp', './images/speed/orange.webp', './images/speed/pear.webp', './images/speed/robi_basket.webp', './images/speed/star.webp', './images/speed/stone.webp', './images/speed/strawberry.webp', './images/speed/worm_head.webp',
  './images/roys_store_bg.webp',
  './images/vparts/firetruck.webp',
  './images/vparts/bus.webp',
  './images/vparts/tractor.webp',
  './images/vparts/airplane.webp',
  './images/vparts/helicopter.webp',
  './images/vparts/train.webp',
  './images/vparts/excavator.webp',
  './images/vparts/bicycle.webp',
  './images/vparts/boat.webp',
  './images/vparts/rocket.webp',
  './images/vparts/motorcycle.webp',
  './images/vparts/garbage.webp',
  './images/freeze/teddy_dancing.webp',
  './images/freeze/teddy_frozen.webp',
  './images/genius/gen_missing/gen_missing1.webp',
  './images/genius/gen_team/gen_team1.webp',
  './images/genius/gen_unexpected/gen_unexpected1.webp',
  './images/genius/gen_inquiry/gen_inquiry1.webp',
  './images/genius/gen_better/gen_better1.webp',
  './images/genius/gen_flexibility/gen_flexibility1.webp',
  './images/genius/gen_patterns/gen_patterns1.webp',
  './images/genius/gen_decisions/gen_decisions1.webp',
  './images/genius/gen_iteration/gen_iteration1.webp',
  './images/genius/gen_coaching/gen_coaching1.webp',
  './images/story_forest_r1.webp',
  './images/story_beaver_r1.webp',
  './images/story_cave_r1.webp',
  './images/story_bear_r1.webp',
  './images/story_bridge_r1.webp',
  './audio/soundmatch/bell.mp3',
  './audio/soundmatch/drum.wav',
  './audio/soundmatch/horn.mp3',
  './audio/soundmatch/car.mp3',
  './audio/soundmatch/phone.mp3',
  './audio/soundmatch/clock.mp3',
  './audio/freeze/dance.mp3',
  './audio/coop/coop_rule_roy.mp3',
  './audio/coop/coop_rule_aba.mp3',
  './audio/coop/coop_memory_praise_roy.mp3',
  './audio/coop/coop_memory_praise_aba.mp3',
  './audio/coop/coop_ask_click.mp3',
  './audio/coop/coop_turn_roy.mp3',
  './audio/coop/coop_turn_aba.mp3',
  './audio/coop/coop_roy_win.mp3',
  './audio/coop/coop_aba_win.mp3',
  './audio/coop/coop_puzzle_victory.mp3',
  './audio/coop/coop_puzzle_err.mp3',
  './audio/coop/tidy_victory.mp3',
  './audio/coop/numwar_roy_win.mp3',
  './audio/coop/numwar_aba_win.mp3',
  './audio/coop/numwar_tie.mp3',
  './audio/coop/numwar_turn_roy.mp3',
  './audio/coop/numwar_turn_aba.mp3',
  './audio/coop/towertalk_turn_roy.mp3',
  './audio/coop/towertalk_turn_aba.mp3',
  './audio/coop/towertalk_err_roy.mp3',
  './audio/coop/towertalk_err_aba.mp3',
  './audio/coop/towertalk_fall.mp3',
  './audio/coop/towertalk_victory.mp3',
  './images/winners/key_roy_reach.webp',
  './images/winners/key_grandpa.webp',
  './images/winners/key_teacher.webp',
  './images/winners/key_aba_help.webp',
  './images/roy_hoodie.webp',
  './images/maor.jpg',
  './images/nitai.jpg',
  './images/aba_yair_sunglasses.webp',
  './images/saba.jpg',
  './images/adi.jpg',
  './images/alin.jpg',
  './images/arya.jpg',
  './images/yahel.jpg',
  './images/yahli.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    // קובץ אחד חסר לא חוסם את כל העדכון: כל קובץ נשמר בנפרד, 12 במקביל
    caches.open(CACHE_NAME).then((cache) => {
      const queue = ASSETS_TO_CACHE.slice();
      const next = () => {
        const url = queue.shift();
        return url ? cache.add(new Request(url, { cache: 'no-cache' })).catch(() => {}).then(next) : undefined;
      };
      return Promise.all(Array.from({ length: 12 }, next));
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(cacheNames.map((cache) => {
        if (cache !== CACHE_NAME) return caches.delete(cache);
      }))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // Bypass SW for videos (range requests)
  if (url.pathname.endsWith('.mp4') || url.pathname.includes('/videos/')) return;

  // Network-first for HTML — always get the freshest version
  if (event.request.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/')) {
    event.respondWith(
      fetch(event.request).then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const clone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return networkResponse;
      }).catch(() => caches.match(event.request))
    );
    return;
  }

  // Cache-first for all other assets (images, audio, fonts)
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;
      return fetch(event.request).then((networkResponse) => {
        if (!networkResponse || networkResponse.status !== 200) return networkResponse;
        const clone = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        return networkResponse;
      }).catch(() => {});
    })
  );
});
