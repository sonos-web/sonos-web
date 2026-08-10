import SoundcloudAPI from '@/services/API/services/soundcloud';

export default {
  data: () => ({
    authorized: null,
  }),
  async created() {
    if (this.$route.query.code) {
      try {
        await SoundcloudAPI.authorize(this.$route.query.code);
        this.authorized = true;
        this.$router.push({ name: 'SoundcloudStream' });
      } catch (error) {
        this.authorized = false;
        console.log(error);
      }
    } else {
      try {
        await SoundcloudAPI.checkAuthorization();
        this.authorized = true;
        if (this.$route.name === 'Soundcloud') {
          this.$router.push({ name: 'SoundcloudStream' });
        }
      } catch (error) {
        this.authorized = false;
        console.log(error);
      }
    }
  },
};
